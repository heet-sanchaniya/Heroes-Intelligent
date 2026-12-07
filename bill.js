(function () {
    'use strict';

    const BILL_REFERENCE_KEY = 'heros_intelligent_estimate_reference';
    const GST_RATE = 0.18;
    const MAX_DISCOUNT = 20;

    function formatPrice(amount) {
        return window.herosProducts.formatPrice(amount);
    }

    function appendTextCell(row, text, className) {
        const cell = document.createElement('td');
        if (className) cell.className = className;
        cell.textContent = text;
        row.appendChild(cell);
        return cell;
    }

    function numberToIndianWords(amount) {
        const smallNumbers = [
            'Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
            'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
            'Seventeen', 'Eighteen', 'Nineteen'
        ];
        const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
        const scales = ['', 'Thousand', 'Lakh', 'Crore', 'Arab', 'Kharab'];

        function underThousand(value) {
            const words = [];
            if (value >= 100) {
                words.push(smallNumbers[Math.floor(value / 100)], 'Hundred');
                value %= 100;
            }
            if (value >= 20) {
                words.push(tens[Math.floor(value / 10)]);
                value %= 10;
            }
            if (value > 0) words.push(smallNumbers[value]);
            return words.join(' ');
        }

        let remaining = Math.floor(amount);
        if (!remaining) return 'Rupees Zero Only';
        const parts = [];
        let group = 0;
        while (remaining > 0 && group < scales.length) {
            const size = group === 0 ? 1000 : 100;
            const value = remaining % size;
            if (value) parts.unshift(underThousand(value) + (scales[group] ? ' ' + scales[group] : ''));
            remaining = Math.floor(remaining / size);
            group += 1;
        }
        if (remaining > 0) return 'Rupees ' + formatPrice(amount) + ' Only';
        return 'Rupees ' + parts.join(' ') + ' Only';
    }

    function getEstimateReference() {
        try {
            const existing = sessionStorage.getItem(BILL_REFERENCE_KEY);
            if (existing) return existing;
        } catch (error) {
            console.warn('Estimate reference could not be restored for this tab.', error);
        }

        const date = new Date();
        const datePart = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, '0'),
            String(date.getDate()).padStart(2, '0')
        ].join('');
        const randomBytes = new Uint8Array(3);
        if (window.crypto && window.crypto.getRandomValues) {
            window.crypto.getRandomValues(randomBytes);
        } else {
            randomBytes.forEach(function (_, index) {
                randomBytes[index] = Math.floor(Math.random() * 256);
            });
        }
        const reference = 'HERO-EST-' + datePart + '-' + Array.from(randomBytes)
            .map(function (byte) { return byte.toString(16).padStart(2, '0'); })
            .join('').toUpperCase();
        try {
            sessionStorage.setItem(BILL_REFERENCE_KEY, reference);
        } catch (error) {
            console.warn('Estimate reference could not be saved for this tab.', error);
        }
        return reference;
    }

    function multiplyInField(left, right) {
        let result = 0;
        for (let bit = 7; bit >= 0; bit -= 1) {
            result = (result << 1) ^ ((result >>> 7) * 0x11d);
            result ^= ((right >>> bit) & 1) * left;
        }
        return result;
    }

    function reedSolomonRemainder(data, degree) {
        let generator = [1];
        let root = 1;
        for (let i = 0; i < degree; i += 1) {
            const next = new Array(generator.length + 1).fill(0);
            generator.forEach(function (coefficient, index) {
                next[index] ^= coefficient;
                next[index + 1] ^= multiplyInField(coefficient, root);
            });
            generator = next;
            root = multiplyInField(root, 2);
        }

        const remainder = data.concat(new Array(degree).fill(0));
        for (let i = 0; i < data.length; i += 1) {
            const factor = remainder[i];
            if (!factor) continue;
            for (let j = 0; j < generator.length; j += 1) {
                remainder[i + j] ^= multiplyInField(generator[j], factor);
            }
        }
        return remainder.slice(data.length);
    }

    function makeQrCodeSvg(value) {
        const bytes = Array.from(value).map(function (character) {
            return character.charCodeAt(0);
        });
        if (bytes.length > 32) throw new RangeError('Estimate reference is too long for its QR code.');

        const bits = [];
        function appendBits(number, length) {
            for (let bit = length - 1; bit >= 0; bit -= 1) {
                bits.push((number >>> bit) & 1);
            }
        }
        appendBits(4, 4);
        appendBits(bytes.length, 8);
        bytes.forEach(function (byte) { appendBits(byte, 8); });
        const dataCapacity = 34 * 8;
        appendBits(0, Math.min(4, dataCapacity - bits.length));
        appendBits(0, Math.min(8 - (bits.length % 8), dataCapacity - bits.length));

        const data = [];
        for (let i = 0; i < bits.length; i += 8) {
            data.push(bits.slice(i, i + 8).reduce(function (byte, bit) {
                return (byte << 1) | bit;
            }, 0));
        }
        let pad = 0;
        while (data.length < 34) {
            data.push(pad % 2 ? 0x11 : 0xec);
            pad += 1;
        }
        const codewords = data.concat(reedSolomonRemainder(data, 10));
        const messageBits = [];
        codewords.forEach(function (byte) {
            for (let bit = 7; bit >= 0; bit -= 1) messageBits.push((byte >>> bit) & 1);
        });

        const size = 25;
        const matrix = Array.from({ length: size }, function () {
            return new Array(size).fill(null);
        });
        function setFunctionModule(x, y, dark) {
            if (x >= 0 && x < size && y >= 0 && y < size) matrix[y][x] = dark;
        }
        function drawFinder(cx, cy) {
            for (let dy = -1; dy <= 7; dy += 1) {
                for (let dx = -1; dx <= 7; dx += 1) {
                    const distance = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
                    setFunctionModule(cx + dx, cy + dy, distance !== 2 && distance !== 4);
                }
            }
        }

        drawFinder(0, 0);
        drawFinder(size - 7, 0);
        drawFinder(0, size - 7);
        for (let i = 8; i < size - 8; i += 1) {
            setFunctionModule(6, i, i % 2 === 0);
            setFunctionModule(i, 6, i % 2 === 0);
        }
        for (let dy = -2; dy <= 2; dy += 1) {
            for (let dx = -2; dx <= 2; dx += 1) {
                const distance = Math.max(Math.abs(dx), Math.abs(dy));
                setFunctionModule(18 + dx, 18 + dy, distance === 2 || distance === 0);
            }
        }

        const formatData = (1 << 3);
        let formatRemainder = formatData << 10;
        for (let bit = 14; bit >= 10; bit -= 1) {
            if ((formatRemainder >>> bit) & 1) formatRemainder ^= 0x537 << (bit - 10);
        }
        const formatBits = ((formatData << 10) | formatRemainder) ^ 0x5412;
        for (let i = 0; i <= 5; i += 1) setFunctionModule(8, i, ((formatBits >>> i) & 1) !== 0);
        setFunctionModule(8, 7, ((formatBits >>> 6) & 1) !== 0);
        setFunctionModule(8, 8, ((formatBits >>> 7) & 1) !== 0);
        setFunctionModule(7, 8, ((formatBits >>> 8) & 1) !== 0);
        for (let i = 9; i < 15; i += 1) {
            setFunctionModule(14 - i, 8, ((formatBits >>> i) & 1) !== 0);
        }
        for (let i = 0; i < 8; i += 1) {
            setFunctionModule(size - 1 - i, 8, ((formatBits >>> i) & 1) !== 0);
        }
        for (let i = 8; i < 15; i += 1) {
            setFunctionModule(8, size - 15 + i, ((formatBits >>> i) & 1) !== 0);
        }
        setFunctionModule(8, size - 8, true);

        let messageIndex = 0;
        let upward = true;
        for (let right = size - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (let vertical = 0; vertical < size; vertical += 1) {
                const y = upward ? size - 1 - vertical : vertical;
                for (let offset = 0; offset < 2; offset += 1) {
                    const x = right - offset;
                    if (matrix[y][x] !== null) continue;
                    let dark = messageIndex < messageBits.length && messageBits[messageIndex] === 1;
                    if ((x + y) % 2 === 0) dark = !dark;
                    matrix[y][x] = dark;
                    messageIndex += 1;
                }
            }
            upward = !upward;
        }

        let path = '';
        matrix.forEach(function (row, y) {
            row.forEach(function (dark, x) {
                if (dark) path += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z';
            });
        });
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 33 33');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', 'QR code containing estimate reference ' + value);
        svg.setAttribute('shape-rendering', 'crispEdges');
        const background = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        background.setAttribute('width', '33');
        background.setAttribute('height', '33');
        background.setAttribute('fill', '#fff');
        const modules = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        modules.setAttribute('d', path);
        modules.setAttribute('fill', '#17232c');
        svg.append(background, modules);
        return svg;
    }

    function getBillLines(cart, discountRate) {
        return cart.map(function (item) {
            const subtotal = item.price * item.quantity;
            const discount = Math.round(subtotal * discountRate / 100);
            const taxable = subtotal - discount;
            const tax = Math.round(taxable * GST_RATE);
            return {
                name: item.name,
                quantity: item.quantity,
                rate: item.price,
                subtotal: subtotal,
                discount: discount,
                taxable: taxable,
                tax: tax,
                total: taxable + tax
            };
        });
    }

    function updateInvoice(cart, reference) {
        const discountInput = document.querySelector('[data-bill-discount]');
        const locationInput = document.querySelector('[data-bill-tax-location]');
        const validation = document.querySelector('[data-bill-validation]');
        const printButton = document.querySelector('[data-bill-print]');
        const discount = Number(discountInput.value);
        if (!Number.isFinite(discount) || discount < 0 || discount > MAX_DISCOUNT) {
            validation.textContent = 'Discount must be between 0% and 20%.';
            validation.hidden = false;
            printButton.disabled = true;
            return;
        }

        const emailInput = document.querySelector('[data-bill-input="customer-email"]');
        if (emailInput.value.trim() && !emailInput.checkValidity()) {
            validation.textContent = 'Enter a valid customer email address or leave it blank.';
            validation.hidden = false;
            printButton.disabled = true;
            return;
        }
        validation.hidden = true;
        printButton.disabled = cart.length === 0;

        const lines = getBillLines(cart, discount);
        const subtotal = lines.reduce(function (sum, line) { return sum + line.subtotal; }, 0);
        const discountAmount = lines.reduce(function (sum, line) { return sum + line.discount; }, 0);
        const taxable = lines.reduce(function (sum, line) { return sum + line.taxable; }, 0);
        const tax = lines.reduce(function (sum, line) { return sum + line.tax; }, 0);
        const totals = document.querySelector('.invoice-totals');
        const cgstRow = document.querySelector('[data-bill-cgst-row]');
        const sgstRow = document.querySelector('[data-bill-sgst-row]');
        const igstRow = document.querySelector('[data-bill-igst-row]');
        const isInterstate = locationInput.value === 'inter';
        const cgst = Math.floor(tax / 2);
        const sgst = tax - cgst;
        const cgstCell = document.querySelector('[data-bill-cgst]');
        const sgstCell = document.querySelector('[data-bill-sgst]');
        const igstCell = document.querySelector('[data-bill-igst]');

        document.querySelector('[data-bill-subtotal]').textContent = formatPrice(subtotal);
        document.querySelector('[data-bill-discount-label]').textContent = '(' + discount + '%)';
        document.querySelector('[data-bill-discount-amount]').textContent =
            (discountAmount ? '−' : '') + formatPrice(discountAmount);
        document.querySelector('[data-bill-taxable]').textContent = formatPrice(taxable);
        document.querySelector('[data-bill-total]').textContent = formatPrice(taxable + tax);
        document.querySelector('[data-bill-total-words]').textContent =
            'Amount in words: ' + numberToIndianWords(taxable + tax);
        cgstCell.textContent = formatPrice(cgst);
        sgstCell.textContent = formatPrice(sgst);
        igstCell.textContent = formatPrice(tax);
        cgstRow.hidden = isInterstate;
        sgstRow.hidden = isInterstate;
        igstRow.hidden = !isInterstate;
        totals.dataset.taxMode = isInterstate ? 'interstate' : 'intrastate';

        const tableBody = document.querySelector('[data-bill-items]');
        tableBody.replaceChildren();
        lines.forEach(function (line) {
            const row = document.createElement('tr');
            appendTextCell(row, line.name, 'invoice-product-name');
            appendTextCell(row, 'To be confirmed');
            appendTextCell(row, String(line.quantity), 'invoice-number');
            appendTextCell(row, formatPrice(line.rate), 'invoice-number');
            appendTextCell(row, formatPrice(line.discount), 'invoice-number');
            appendTextCell(row, formatPrice(line.taxable), 'invoice-number');
            appendTextCell(row, formatPrice(line.tax) + ' (18%)', 'invoice-number');
            appendTextCell(row, formatPrice(line.total), 'invoice-number invoice-line-total');
            tableBody.appendChild(row);
        });
        document.querySelector('[data-bill-reference]').textContent = reference;
        document.querySelector('[data-bill-qr-reference]').textContent = reference;

        const taxLocation = document.querySelector('[data-bill-tax-location]');
        document.querySelector('[data-bill-place-of-supply]').textContent =
            taxLocation.value === 'inter' ? 'Outside Gujarat (illustrative IGST)' : 'Gujarat (illustrative CGST + SGST)';
    }

    function bindCustomerDetails() {
        document.querySelectorAll('[data-bill-input]').forEach(function (input) {
            input.addEventListener('input', function () {
                const key = input.dataset.billInput;
                const value = input.value.trim();
                const defaults = {
                    'customer-name': 'Customer name not provided',
                    'customer-address': 'Billing address not provided',
                    'customer-phone': 'Not provided',
                    'customer-email': 'Not provided'
                };
                const target = document.querySelector('[data-bill-value="' + key + '"]');
                if (target) target.textContent = value || defaults[key] || '';
                if (key === 'customer-gstin') {
                    document.querySelector('[data-customer-gstin-row]').hidden = !value;
                }
                const cart = window.herosCart.getCart();
                updateInvoice(cart, getEstimateReference());
            });
        });
    }

    function initializeBill() {
        const cart = window.herosCart.getCart();
        const paper = document.querySelector('[data-invoice-paper]');
        const controls = document.querySelector('[data-bill-controls]');
        const emptyState = document.querySelector('[data-bill-empty]');
        const printButton = document.querySelector('[data-bill-print]');

        if (!cart.length) {
            paper.hidden = true;
            controls.hidden = true;
            emptyState.hidden = false;
            printButton.disabled = true;
            return;
        }

        paper.hidden = false;
        controls.hidden = false;
        emptyState.hidden = true;
        const reference = getEstimateReference();
        const date = new Intl.DateTimeFormat('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(new Date());
        document.querySelector('[data-bill-date]').textContent = date;
        document.querySelector('[data-bill-qr]').replaceChildren(makeQrCodeSvg(reference));

        document.querySelector('[data-bill-discount]').addEventListener('input', function () {
            updateInvoice(window.herosCart.getCart(), reference);
        });
        document.querySelector('[data-bill-tax-location]').addEventListener('change', function () {
            updateInvoice(window.herosCart.getCart(), reference);
        });
        document.querySelector('[data-bill-print]').addEventListener('click', function () {
            if (window.herosCart.getCart().length) window.print();
        });
        bindCustomerDetails();
        updateInvoice(cart, reference);

        window.addEventListener('heros:cart-updated', function () {
            const currentCart = window.herosCart.getCart();
            paper.hidden = currentCart.length === 0;
            controls.hidden = currentCart.length === 0;
            emptyState.hidden = currentCart.length > 0;
            updateInvoice(currentCart, reference);
        });
    }

    document.addEventListener('DOMContentLoaded', initializeBill);
})();
