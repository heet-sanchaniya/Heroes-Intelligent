(function () {
    'use strict';

    const pagePaths = [
        'index.html',
        'Home.html',
        'Talk our my team.html',
        'benefit-1.html',
        'benefit-2.html',
        'benefit-3.html',
        'benefit-4.html',
        'benefit-5.html',
        'benefit-6.html',
        'benefit-7.html',
        'benefit-8.html',
        'benefit-9.html',
        'benefit-10.html',
        'benefit-11.html',
        'benefit-12.html',
        'benifits.html',
        'bill.html',
        'blog.html',
        'cart.html',
        'contact.html',
        'drone.html',
        'drone-1.html',
        'drone-2.html',
        'drone-3.html',
        'drone-4.html',
        'drone-5.html',
        'drone-6.html',
        'drone-7.html',
        'drone-8.html',
        'drone-9.html',
        'login.html',
        'logout.html',
        'register.html',
        'robot-1.html',
        'robot-2.html',
        'robot-3.html',
        'robot-4.html',
        'robot-5.html',
        'robot-6.html',
        'robot-7.html',
        'robot-8.html',
        'robot-9.html',
        'robots.html'
    ];
    const themeKey = 'heros_intelligent_theme';
    const demoSessionKey = 'heros_intelligent_demo_session';
    const products = {
        'robot-1': { name: 'Unitree G1 — Unitree Robotics', type: 'Robot', price: 1600000 },
        'robot-2': { name: 'Figure 02 — Figure AI', type: 'Robot', price: 25000000 },
        'robot-3': { name: 'UBTECH Walker S2', type: 'Robot', price: 15000000 },
        'robot-4': { name: 'Tesla Optimus', type: 'Robot', price: 20000000 },
        'robot-5': { name: 'UBTECH Walker Tienkung', type: 'Robot', price: 12500000 },
        'robot-6': { name: 'Tesla Bot (Tesla Optimus)', type: 'Robot', price: 20000000 },
        'robot-7': { name: 'AgiBot A2', type: 'Robot', price: 18000000 },
        'robot-8': { name: '4NE-1 — NEURA Robotics', type: 'Robot', price: 20000000 },
        'robot-9': { name: 'Atlas', type: 'Robot', price: 30000000 },
        'drone-1': { name: 'DJI Mavic 4 Pro', type: 'Drone', price: 220000 },
        'drone-2': { name: 'DJI Agras T40', type: 'Drone', price: 1200000 },
        'drone-3': { name: 'Autel EVO Max 4T', type: 'Drone', price: 1000000 },
        'drone-4': { name: 'Skydio X10', type: 'Drone', price: 1500000 },
        'drone-5': { name: 'Parrot Anafi AI', type: 'Drone', price: 400000 },
        'drone-6': { name: 'DJI Matrice 350 RTK', type: 'Drone', price: 1000000 },
        'drone-7': { name: 'Enterprise Inspection Drone', type: 'Drone', price: 1200000 },
        'drone-8': { name: 'Aerial Survey Drone', type: 'Drone', price: 800000 },
        'drone-9': { name: 'DJI Matrice 300 RTK', type: 'Drone', price: 800000 }
    };
    const sharedRobotFeatures = [
        'Multi-axis collaborative robots',
        'Real-time production monitoring',
        'Adaptive automation technology',
        'Reduced production cycle time by 60%',
        'Full safety compliance'
    ];
    const sharedDroneFeatures = [
        '4K/8K imaging capability',
        'Sub-centimeter GPS accuracy',
        '60-minute flight time',
        'LiDAR sensor included',
        'Weather-resistant design'
    ];
    const productGalleryDetails = {
        'robot-1': {
            title: 'Unitree G1 - Unitree Robotics',
            description: 'Our advanced manufacturing solutions leverage cutting-edge robotic technology and AI-driven precision to deliver unmatched quality and efficiency. Designed for large-scale production environments, this solution integrates seamlessly with existing manufacturing infrastructure.',
            featuresHeading: 'Key Features:',
            features: ['Precision tolerances up to 0.1mm', 'Production speed: 500+ units/hour', 'AI-powered quality control', '24/7 autonomous operation', 'Easy integration with existing systems']
        },
        'robot-2': {
            title: 'Figure 02 - Figure AI',
            description: 'Transform your production line with our state-of-the-art robotics and automation solutions. Featuring advanced control systems and collaborative robots that work seamlessly with your human workforce.',
            featuresHeading: 'Key Features:',
            features: sharedRobotFeatures
        },
        'robot-3': {
            title: 'UBTECH Walker S2',
            description: 'Transform your production line with our state-of-the-art robotics and automation solutions. Featuring advanced control systems and collaborative robots that work seamlessly with your human workforce.',
            featuresHeading: 'Key Features:',
            features: sharedRobotFeatures
        },
        'robot-4': {
            title: 'Tesla Optimus',
            description: 'Transform your production line with our state-of-the-art robotics and automation solutions. Featuring advanced control systems and collaborative robots that work seamlessly with your human workforce.',
            featuresHeading: 'Key Features:',
            features: sharedRobotFeatures
        },
        'robot-5': {
            title: 'UBTECH Walker Tienkung',
            description: 'Transform your production line with our state-of-the-art robotics and automation solutions. Featuring advanced control systems and collaborative robots that work seamlessly with your human workforce.',
            featuresHeading: 'Key Features:',
            features: sharedRobotFeatures
        },
        'robot-6': {
            title: 'Tesla Bot (Tesla Optimus)',
            description: 'Transform your production line with our state-of-the-art robotics and automation solutions. Featuring advanced control systems and collaborative robots that work seamlessly with your human workforce.',
            featuresHeading: 'Key Features:',
            features: sharedRobotFeatures
        },
        'robot-7': {
            title: 'AgiBot A2',
            description: 'A full-size bipedal humanoid robot developed by AgiBot. The A2 represents a general-purpose approach to embodied AI, bringing perception, movement, and task execution together in a human-oriented form.',
            featuresHeading: 'Product overview:',
            features: ['Full-size bipedal humanoid platform', 'Designed for embodied-AI research and development', 'Perception and movement for human-oriented environments', 'Potential applications across research and industrial workflows', 'Capabilities depend on configuration and deployment']
        },
        'robot-8': {
            title: '4NE-1 — NEURA Robotics',
            description: "NEURA Robotics' 4NE-1 is a humanoid robot platform developed around cognitive robotics and physical AI. It is designed to perceive and interact with people and its environment, with capabilities depending on the platform configuration and application.",
            featuresHeading: 'Product overview:',
            features: ['Humanoid form designed for human-oriented spaces', 'Developed with a focus on cognitive robotics', 'Combines sensing, perception, and robotic movement', 'Intended for research and future service or industrial tasks', 'Capabilities depend on configuration and deployment']
        },
        'robot-9': {
            title: 'Atlas',
            description: 'Atlas is a humanoid robot developed by Boston Dynamics for advanced robotics research and development. Its dynamic movement and human-like form make it a platform for exploring how robots can operate in complex environments.',
            featuresHeading: 'Product overview:',
            features: ['Humanoid robotics research platform', 'Designed to explore dynamic whole-body movement', 'Supports development for complex environments', 'Relevant to robotics research and industrial exploration', 'Availability and capabilities depend on program and configuration']
        },
        'drone-1': {
            title: 'Dji Mavic 4pro',
            description: 'Advanced camera drone designed for professional aerial photography and high-quality video, A robot is a programmable machine that can automatically sense its environment, process data, and perform physical tasks.',
            featuresHeading: 'Key Features:',
            features: sharedDroneFeatures
        },
        'drone-2': {
            title: 'Dji Agras T40',
            description: 'Advanced camera drone designed for Smart agricultural drone designed for efficient crop spraying and farming operations.',
            featuresHeading: 'Key Features:',
            features: sharedDroneFeatures
        },
        'drone-3': {
            title: 'Autel EVO Max 4T',
            description: 'Advanced camera drone designed for Professional enterprise drone with advanced cameras for inspection, mapping, and aerial missions.',
            featuresHeading: 'Key Features:',
            features: sharedDroneFeatures
        },
        'drone-4': {
            title: 'Skydio X10',
            description: 'Advanced camera drone designed for Intelligent autonomous drone built for inspection, public safety, and detailed aerial imaging.',
            featuresHeading: 'Key Features:',
            features: sharedDroneFeatures
        },
        'drone-5': {
            title: 'Parrot Anafi AI',
            description: 'Advanced camera drone designed for Compact smart drone featuring advanced imaging, mapping, and AI-powered flight capabilities.',
            featuresHeading: 'Key Features:',
            features: sharedDroneFeatures
        },
        'drone-6': {
            title: 'Dji Matrice 350 RTK',
            description: 'Advanced camera drone designed for Powerful industrial drone designed for surveying, inspection, mapping, and professional missions.',
            featuresHeading: 'Key Features:',
            features: sharedDroneFeatures
        },
        'drone-7': {
            title: 'Enterprise Inspection Drone',
            description: 'An aerial platform for teams that need a flexible view of infrastructure and large sites. Use it to support visual checks and document conditions while keeping inspection planning and safe operation at the center.',
            featuresHeading: 'Product overview:',
            features: ['Aerial viewpoint for infrastructure and site observation', 'Supports repeatable visual inspection workflows', 'Helps document hard-to-reach locations', 'Use with mission planning and image review procedures', 'Capabilities depend on aircraft and sensor configuration']
        },
        'drone-8': {
            title: 'Aerial Survey Drone',
            description: 'An aerial platform for teams collecting visual information across land, construction, and infrastructure projects. Planned flights can help teams document site conditions and organize information for mapping and review.',
            featuresHeading: 'Product overview:',
            features: ['Designed for planned site observation and data capture', 'Supports aerial documentation for project teams', 'Can complement surveying and mapping workflows', 'Requires suitable mission planning and data review', 'Accuracy depends on sensors, workflow, and ground verification']
        },
        'drone-9': {
            title: 'DJI Matrice 300 RTK',
            description: 'An enterprise drone platform built for demanding aerial operations. The Matrice 300 RTK supports professional workflows such as inspection and surveying when paired with compatible payloads and an appropriate mission plan.',
            featuresHeading: 'Product overview:',
            features: ['Enterprise platform for professional aerial operations', 'RTK positioning support for compatible workflows', 'Supports compatible payloads for different tasks', 'Designed for inspection, surveying, and site documentation', 'Mission results depend on payload, conditions, and setup']
        }
    };

    function getProductByPath(path) {
        let pathname;
        try {
            pathname = new URL(path, window.location.href).pathname;
        } catch (error) {
            return null;
        }
        const match = pathname.match(/(?:^|\/)((?:robot|drone)-\d+)\.html$/i);
        return match ? products[match[1].toLowerCase()] || null : null;
    }

    function getProductByName(name, type) {
        const normalizedName = String(name).toLowerCase().replace(/[^a-z0-9]+/g, '');
        return Object.keys(products).map(function (key) { return products[key]; }).find(function (product) {
            return product.type === type &&
                product.name.toLowerCase().replace(/[^a-z0-9]+/g, '') === normalizedName;
        }) || null;
    }

    function formatPrice(price) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);
    }

    window.herosProducts = {
        getByPath: getProductByPath,
        getByName: getProductByName,
        formatPrice: formatPrice
    };

    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text) element.textContent = text;
        return element;
    }

    function currentPageName() {
        return window.location.pathname.split('/').pop().toLowerCase();
    }

    function hasDemoSession() {
        try {
            return localStorage.getItem(demoSessionKey) === 'active' ||
                sessionStorage.getItem(demoSessionKey) === 'active';
        } catch (error) {
            console.warn('Demo sign-in state could not be read.', error);
            return false;
        }
    }

    function clearDemoSession() {
        try {
            localStorage.removeItem(demoSessionKey);
            sessionStorage.removeItem(demoSessionKey);
        } catch (error) {
            console.warn('Demo sign-in state could not be cleared.', error);
        }
    }

    function saveDemoSession(remember) {
        try {
            if (remember) {
                localStorage.setItem(demoSessionKey, 'active');
                sessionStorage.removeItem(demoSessionKey);
            } else {
                sessionStorage.setItem(demoSessionKey, 'active');
                localStorage.removeItem(demoSessionKey);
            }
            return true;
        } catch (error) {
            console.error('Demo sign-in state could not be saved.', error);
            return false;
        }
    }

    function getPostLoginUrl() {
        const loginUrl = new URL('login.html', window.location.href);
        const fallback = new URL('Home.html', window.location.href);
        const requested = new URLSearchParams(window.location.search).get('next');
        if (!requested) return fallback.href;

        let destination;
        try {
            destination = new URL(requested, loginUrl.href);
        } catch (error) {
            return fallback.href;
        }

        const directory = loginUrl.pathname.slice(0, loginUrl.pathname.lastIndexOf('/') + 1);
        const destinationPage = destination.pathname.split('/').pop().toLowerCase();
        if (destination.origin !== loginUrl.origin ||
            !destination.pathname.startsWith(directory) ||
            ['login.html', 'register.html', 'logout.html'].includes(destinationPage)) {
            return fallback.href;
        }
        return destination.href;
    }

    function protectPage() {
        const page = currentPageName();
        if (page === 'logout.html') {
            clearDemoSession();
            return;
        }
        if (['login.html', 'register.html'].includes(page) || hasDemoSession()) return;

        const loginUrl = new URL('login.html', window.location.href);
        loginUrl.searchParams.set('next', window.location.pathname + window.location.search + window.location.hash);
        window.location.replace(loginUrl.href);
    }

    function setupTheme() {
        let theme = 'light';
        try {
            theme = localStorage.getItem(themeKey) || 'light';
        } catch (error) {
            console.warn('Theme preference could not be loaded.', error);
        }

        document.body.dataset.theme = theme;
        const button = createElement('button', 'site-tool-button site-theme-toggle');
        button.type = 'button';
        button.setAttribute('aria-label', 'Switch to dark mode');
        button.addEventListener('click', function () {
            theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
            document.body.dataset.theme = theme;
            button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
            button.setAttribute('aria-pressed', String(theme === 'dark'));
            button.innerHTML = theme === 'dark' ? '<span aria-hidden="true">☀</span><span class="site-tool-label">Light mode</span>' : '<span aria-hidden="true">◐</span><span class="site-tool-label">Dark mode</span>';
            try {
                localStorage.setItem(themeKey, theme);
            } catch (error) {
                console.warn('Theme preference could not be saved.', error);
            }
        });
        button.setAttribute('aria-pressed', String(theme === 'dark'));
        button.innerHTML = theme === 'dark' ? '<span aria-hidden="true">☀</span><span class="site-tool-label">Light mode</span>' : '<span aria-hidden="true">◐</span><span class="site-tool-label">Dark mode</span>';
        return button;
    }

    function updateCartNavigation() {
        const link = document.querySelector('.cart-nav-link');
        const badge = link && link.querySelector('.cart-nav-count');
        if (!link || !badge) return;

        try {
            let cart;
            if (window.herosCart && typeof window.herosCart.getCart === 'function') {
                cart = window.herosCart.getCart();
            } else {
                const saved = localStorage.getItem('heros_intelligent_cart');
                cart = saved ? JSON.parse(saved) : [];
                if (!Array.isArray(cart)) throw new TypeError('Saved cart data is not a list.');
            }
            const total = cart.reduce(function (sum, item) {
                if (!item || typeof item.name !== 'string') return sum;
                const quantity = Number(item.quantity);
                return sum + (Number.isInteger(quantity) && quantity > 0 ? quantity : 1);
            }, 0);
            badge.textContent = String(total);
            link.setAttribute('aria-label', 'Cart, ' + total + ' ' + (total === 1 ? 'item' : 'items'));
            link.classList.toggle('has-items', total > 0);
        } catch (error) {
            badge.textContent = '!';
            link.setAttribute('aria-label', 'Cart count unavailable');
            console.warn('Cart count could not be loaded.', error);
        }
    }

    function setupFooterAccountLink() {
        document.querySelectorAll('.site-footer').forEach(function (footer) {
            if (footer.querySelector('a[href="register.html"]')) return;

            const columns = Array.from(footer.querySelectorAll('.site-footer-column'));
            const discover = columns.find(function (column) {
                const heading = column.querySelector('h3');
                return heading && heading.textContent.trim().toLowerCase() === 'discover';
            });
            if (!discover) return;

            const accountLink = createElement('a', 'site-footer-account-link', 'Create account');
            accountLink.href = 'register.html';
            const loginLink = discover.querySelector('a[href="login.html"]');
            if (loginLink) loginLink.insertAdjacentElement('afterend', accountLink);
            else discover.appendChild(accountLink);
        });
    }

    function setupMenu() {
        const nav = document.querySelector('nav');
        const links = nav && nav.querySelector('.nav-links');
        if (!nav || !links) return;

        const button = createElement('button', 'site-menu-toggle');
        button.type = 'button';
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Open navigation menu');
        button.setAttribute('aria-controls', 'site-navigation-links');
        button.innerHTML = '<span></span><span></span><span></span>';
        links.id = 'site-navigation-links';
        nav.insertBefore(button, links);

        if (!links.querySelector('.cart-nav-link')) {
            const cartLink = createElement('a', 'cart-nav-link');
            cartLink.href = 'cart.html';
            cartLink.setAttribute('aria-label', 'Cart, 0 items');
            cartLink.append(
                createElement('span', 'cart-nav-label', 'Cart'),
                createElement('span', 'cart-nav-count', '0')
            );
            links.appendChild(cartLink);
        }
        updateCartNavigation();
        window.addEventListener('heros:cart-updated', updateCartNavigation);
        window.addEventListener('storage', function (event) {
            if (event.key === 'heros_intelligent_cart') updateCartNavigation();
        });

        button.addEventListener('click', function () {
            const isOpen = button.getAttribute('aria-expanded') === 'true';
            button.setAttribute('aria-expanded', String(!isOpen));
            button.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
            nav.classList.toggle('site-menu-open', !isOpen);
        });

        links.addEventListener('click', function (event) {
            if (event.target.closest('a')) {
                button.setAttribute('aria-expanded', 'false');
                button.setAttribute('aria-label', 'Open navigation menu');
                nav.classList.remove('site-menu-open');
            }
        });
    }

    function setupCartQuotePrefill() {
        const products = new URLSearchParams(window.location.search).get('cart');
        const message = document.querySelector('.contact-form textarea[name="message"]');
        if (!products || !message || message.value.trim()) return;

        message.value = 'Hello, I would like a quote for these products:\n' +
            products + '\n\nPlease contact me with pricing and availability.';
        message.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function setupProductCatalogSearch() {
        const input = document.querySelector('[data-product-search]');
        if (!input) return;

        const type = input.dataset.productSearch;
        const grid = document.querySelector('[data-product-grid]');
        const status = document.querySelector('[data-product-search-status]');
        const emptyState = document.querySelector('[data-product-search-empty]');
        if (!grid || !status || !emptyState) {
            console.error('Product search could not start because catalog markup is incomplete.');
            return;
        }

        const cards = Array.from(grid.querySelectorAll('.product-card'));
        const searchableCards = cards.map(function (card) {
            const image = card.querySelector('img');
            const searchableText = [
                card.textContent,
                image ? image.alt : '',
                card.querySelector('a') ? card.querySelector('a').getAttribute('href') : ''
            ].join(' ').toLowerCase();
            return { card: card, searchableText: searchableText };
        });

        function filterProducts() {
            const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
            let visibleCount = 0;
            grid.classList.toggle('has-filter-query', terms.length > 0);
            searchableCards.forEach(function (product) {
                const matches = terms.every(function (term) {
                    return product.searchableText.includes(term);
                });
                product.card.hidden = !matches;
                if (matches) visibleCount += 1;
            });

            status.textContent = 'Showing ' + visibleCount + ' of ' + cards.length + ' ' +
                type + (cards.length === 1 ? ' product' : ' products');
            emptyState.hidden = visibleCount > 0;
        }

        input.addEventListener('input', filterProducts);
        filterProducts();
    }

    function setupMotion() {
        if (typeof window.IntersectionObserver !== 'function' ||
            (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            return;
        }

        const targets = document.querySelectorAll([
            '.hero-content',
            '.home-showcase-heading',
            '.showcase-card',
            '.products-title',
            '.products-subtitle',
            '.products-grid .product-card',
            '.home-blog-heading',
            '.home-blog-grid .blog-card',
            '.blog-page-heading',
            '.blog-featured',
            '.blog-results-bar',
            '.blog-grid .blog-card'
        ].join(','));
        if (!targets.length) return;

        let observer;
        function revealTarget(target) {
            target.classList.add('is-motion-visible');
            observer.unobserve(target);
        }

        function revealTargetsPassedBy() {
            targets.forEach(function (target) {
                if (target.classList.contains('is-motion-visible')) return;
                if (target.getBoundingClientRect().bottom <= window.innerHeight + 80) {
                    revealTarget(target);
                }
            });
            if (Array.prototype.every.call(targets, function (target) {
                return target.classList.contains('is-motion-visible');
            })) {
                window.removeEventListener('scroll', revealTargetsPassedBy);
            }
        }

        observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                revealTarget(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });

        targets.forEach(function (target) {
            target.classList.add('motion-reveal');
            observer.observe(target);
        });
        window.addEventListener('scroll', revealTargetsPassedBy, { passive: true });
        revealTargetsPassedBy();
    }

    function renderProductPricing(pricing, product) {
        if (!pricing || !product) return;
        let price = pricing.querySelector('.price');
        if (!price) {
            price = createElement('span', 'price');
            pricing.prepend(price);
        }
        price.textContent = formatPrice(product.price);
        price.setAttribute('aria-label', 'Illustrative price ' + price.textContent);
        pricing.dataset.productPrice = String(product.price);

        let note = pricing.querySelector('.product-price-note');
        if (!note) {
            note = createElement('span', 'product-price-note');
            pricing.appendChild(note);
        }
        note.textContent = 'Illustrative estimate; final quote may vary by configuration, taxes, and delivery.';
    }

    function setupProductPrices() {
        document.querySelectorAll('.product-card').forEach(function (card) {
            const link = card.querySelector('a[href]');
            const footer = card.querySelector('.product-footer');
            const product = link && getProductByPath(link.getAttribute('href'));
            if (!product || !footer) return;

            let price = footer.querySelector('.product-card-price');
            if (!price) {
                price = createElement('span', 'product-card-price');
                footer.appendChild(price);
            }
            price.textContent = 'Estimate · ' + formatPrice(product.price);
        });

        const currentProduct = getProductByPath(window.location.pathname);
        const pricing = document.querySelector('.product-detail-info .product-pricing');
        if (currentProduct && pricing) renderProductPricing(pricing, currentProduct);
    }

    function setupForms() {
        const forms = document.querySelectorAll('.contact-form, .auth-form');
        forms.forEach(function (form) {
            form.noValidate = true;
            const kind = form.dataset.formKind || (form.classList.contains('contact-form') ? 'contact' : 'login');
            const feedback = createElement('p', 'form-feedback');
            feedback.hidden = true;
            feedback.setAttribute('role', 'status');
            feedback.setAttribute('aria-live', 'polite');
            form.appendChild(feedback);

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            const fieldErrors = new Map();

            function clearFieldValidity(field) {
                if (!field) return;
                field.setCustomValidity('');
                field.removeAttribute('aria-invalid');
                const error = fieldErrors.get(field);
                if (error) {
                    error.textContent = '';
                    error.hidden = true;
                }
            }

            function validateField(field) {
                if (!field) return true;
                clearFieldValidity(field);
                const value = field.value.trim();
                const label = field.name || field.id || '';

                if (field.required && !value) {
                    field.setCustomValidity('Please complete this required field.');
                } else if (field.type === 'email' && value && !emailPattern.test(value)) {
                    field.setCustomValidity('Enter a valid email address, such as name@example.com.');
                } else if (field.type === 'tel' && value) {
                    const digits = value.replace(/\D/g, '');
                    if (!/^\+?[0-9\s().-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
                        field.setCustomValidity('Enter a valid phone number with 7 to 15 digits.');
                    }
                } else if ((label === 'name' || field.id === 'name') && value && value.length < 2) {
                    field.setCustomValidity('Enter at least 2 characters for the name.');
                } else if (label === 'message' && value && value.length < 10) {
                    field.setCustomValidity('Enter at least 10 characters for the project details.');
                } else if (field.hasAttribute('data-password') && field.value.length < 8) {
                    field.setCustomValidity('Use at least 8 characters.');
                } else if (field.hasAttribute('data-password-confirm')) {
                    const password = form.querySelector('[data-password]');
                    if (password && value !== password.value) {
                        field.setCustomValidity('Passwords do not match.');
                    }
                }

                const valid = field.checkValidity();
                const error = fieldErrors.get(field);
                if (!valid) {
                    field.setAttribute('aria-invalid', 'true');
                    error.textContent = field.validationMessage;
                    error.hidden = false;
                }
                return valid;
            }

            form.querySelectorAll('input, textarea, select').forEach(function (field) {
                const error = createElement('small', 'field-error');
                error.id = (field.id || field.name || 'field') + '-error';
                error.hidden = true;
                error.setAttribute('aria-live', 'polite');
                field.parentNode.insertBefore(error, field.nextSibling);
                fieldErrors.set(field, error);
                const describedBy = field.getAttribute('aria-describedby');
                field.setAttribute(
                    'aria-describedby',
                    describedBy ? describedBy + ' ' + error.id : error.id
                );

                field.addEventListener('blur', function () {
                    validateField(field);
                });
                field.addEventListener('input', function () {
                    if (field.hasAttribute('aria-invalid') || field.hasAttribute('data-password-confirm')) {
                        validateField(field);
                    }
                });
                field.addEventListener('change', function () {
                    if (field.hasAttribute('aria-invalid')) validateField(field);
                });
            });

            const confirmationInput = form.querySelector('[data-password-confirm]');
            const passwordInput = form.querySelector('[data-password]');
            if (confirmationInput && passwordInput) {
                passwordInput.addEventListener('input', function () {
                    if (confirmationInput.value || confirmationInput.hasAttribute('aria-invalid')) {
                        validateField(confirmationInput);
                    }
                });
            }

            form.addEventListener('submit', function (event) {
                event.preventDefault();
                feedback.hidden = true;
                feedback.classList.remove('is-success', 'is-error', 'is-notice');

                form.querySelectorAll('input, textarea, select').forEach(validateField);

                if (!form.checkValidity()) {
                    feedback.textContent = 'Check the highlighted fields and try again.';
                    feedback.classList.add('is-error');
                    feedback.hidden = false;
                    return;
                }

                if (kind === 'login') {
                    const remember = form.querySelector('.auth-remember input');
                    if (!saveDemoSession(Boolean(remember && remember.checked))) {
                        feedback.textContent = 'Could not save demo sign-in in this browser. Check storage permissions and try again.';
                        feedback.classList.add('is-error');
                        feedback.hidden = false;
                        return;
                    }
                    window.location.replace(getPostLoginUrl());
                    return;
                }

                if (kind === 'contact') {
                    form.reset();
                    form.querySelectorAll('input, textarea, select').forEach(clearFieldValidity);
                    return;
                }

                feedback.classList.add('is-notice');
                if (kind === 'register') {
                    feedback.textContent = 'Your details look good, but account creation is not available yet.';
                } else {
                    feedback.textContent = 'Your details look good, but sign-in is not available yet.';
                }
                feedback.hidden = false;
            });
        });
    }

    function setupLoginSessionNotice() {
        const form = document.querySelector('.auth-form[data-form-kind="login"]');
        const notice = document.querySelector('[data-active-session]');
        if (!form || !notice || !hasDemoSession()) return;

        form.hidden = true;
        notice.hidden = false;
    }

    function setupImageGallery() {
        document.addEventListener('keydown', function (event) {
            const preview = document.querySelector('.image-preview.is-open');
            if (event.key === 'Escape' && preview) preview.closePreview();
        });

        const mainImage = document.querySelector('.product-detail-image img');
        const imageArea = mainImage && mainImage.closest('.product-detail-image');
        const productContainer = imageArea && imageArea.closest('.product-detail-container');

        document.querySelectorAll('.blog-card img').forEach(function (image) {
            image.tabIndex = 0;
            image.setAttribute('role', 'button');
            image.setAttribute('aria-label', 'Open image preview: ' + (image.alt || 'Article image'));
            image.addEventListener('click', function () { openPreview(image.src, image.alt || 'Article image'); });
            image.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openPreview(image.src, image.alt || 'Article image');
                }
            });
        });

        if (!mainImage || !imageArea || !productContainer) return;

        const relatedCards = Array.from(document.querySelectorAll('.related-products .product-card, .product-detail ~ .products .product-card'));
        const candidates = [
            { image: mainImage, href: '', isCurrentProduct: true },
            ...relatedCards.map(function (card) {
                const image = card.querySelector('img.img-1');
                const link = card.querySelector('a[href]');
                return image ? {
                    image: image,
                    href: link ? link.getAttribute('href') : '',
                    fallbackTitle: (card.querySelector('.product-footer > span') || image).textContent.trim() || image.alt,
                    isCurrentProduct: false
                } : null;
            }).filter(Boolean)
        ];
        const getProductSequence = function (candidate) {
            const path = candidate.href || window.location.pathname;
            const match = path.match(/(?:^|\/)(?:robot|drone)-(\d+)\.html(?:[?#].*)?$/i);
            return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
        };
        candidates.sort(function (a, b) {
            return getProductSequence(a) - getProductSequence(b);
        });

        const images = [];
        const seen = new Set();
        candidates.forEach(function (candidate) {
            const source = candidate.image.getAttribute('src');
            if (source && !seen.has(source)) {
                seen.add(source);
                images.push({
                    src: source,
                    alt: candidate.image.alt || 'Product image',
                    title: candidate.fallbackTitle || candidate.image.alt || 'Product',
                    href: candidate.href,
                    isCurrentProduct: candidate.isCurrentProduct
                });
            }
        });
        if (!images.length) return;
        let activeIndex = images.findIndex(function (image) { return image.isCurrentProduct; });
        if (activeIndex < 0) activeIndex = 0;
        let requestedIndex = activeIndex;

        const productInfo = productContainer.querySelector('.product-detail-info');
        const productTitle = productInfo && productInfo.querySelector('h1');
        const productDescription = productInfo && productInfo.querySelector('.product-description');
        let productSpecs = productInfo && productInfo.querySelector('.product-specs');
        let productPricing = productInfo && productInfo.querySelector('.product-pricing');
        const originalProduct = {
            title: productTitle ? productTitle.textContent : '',
            description: productDescription ? productDescription.textContent : '',
            specs: productSpecs && productSpecs.cloneNode(true),
            pricing: productPricing && productPricing.cloneNode(true),
            catalogProduct: getProductByPath(window.location.pathname),
            pageTitle: document.title
        };
        const productInfoCache = new Map();
        let infoChangeId = 0;
        let updateGalleryCount = function () {};
        let galleryStatus;

        // Gallery images belong to linked products, so load their matching detail content.
        function loadProductInfo(path) {
            if (productInfoCache.has(path)) return productInfoCache.get(path);
            const request = fetch(path).then(function (response) {
                if (!response.ok) throw new Error(path + ' returned ' + response.status);
                return response.text();
            }).then(function (html) {
                const page = new DOMParser().parseFromString(html, 'text/html');
                const info = page.querySelector('.product-detail-info');
                const title = info && info.querySelector('h1');
                const description = info && info.querySelector('.product-description');
                const specs = info && info.querySelector('.product-specs');
                if (!title || !description || !specs) {
                    throw new Error('Product details were not found in ' + path);
                }
                return {
                    title: title.textContent,
                    description: description.textContent,
                    specs: document.importNode(specs, true),
                    pricing: info.querySelector('.product-pricing') &&
                        document.importNode(info.querySelector('.product-pricing'), true),
                    catalogProduct: getProductByPath(path),
                    pageTitle: page.title
                };
            });
            productInfoCache.set(path, request);
            request.catch(function () { productInfoCache.delete(path); });
            return request;
        }

        function updateProductInfo(details) {
            if (productTitle) productTitle.textContent = details.title.trim();
            if (productDescription) productDescription.textContent = details.description.trim();
            if (details.specs && productSpecs) {
                const replacement = details.specs.cloneNode(true);
                productSpecs.replaceWith(replacement);
                productSpecs = replacement;
            }
            if (details.pricing && productPricing) {
                const replacement = details.pricing.cloneNode(true);
                productPricing.replaceWith(replacement);
                productPricing = replacement;
            }
            if (details.catalogProduct) renderProductPricing(productPricing, details.catalogProduct);
            document.title = details.pageTitle;
            if (productInfo) productInfo.removeAttribute('aria-busy');
            animateProductChange(productInfo);
        }

        function animateProductChange(element) {
            if (!element) return;
            element.classList.remove('product-content-change');
            void element.offsetWidth;
            element.classList.add('product-content-change');
        }

        function transitionProductImage(selectedImage) {
            if (mainImage.getAttribute('src') === selectedImage.src) {
                mainImage.alt = selectedImage.alt;
                return;
            }

            const reduceMotion = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            imageArea.querySelectorAll('.product-gallery-previous-image').forEach(function (image) {
                image.remove();
            });

            if (!reduceMotion) {
                const previousImage = mainImage.cloneNode(false);
                previousImage.className = 'product-gallery-previous-image';
                previousImage.alt = '';
                previousImage.removeAttribute('tabindex');
                previousImage.removeAttribute('role');
                previousImage.setAttribute('aria-hidden', 'true');
                imageArea.appendChild(previousImage);
                previousImage.addEventListener('animationend', function () {
                    previousImage.remove();
                }, { once: true });
                window.setTimeout(function () { previousImage.remove(); }, 750);
            }

            mainImage.src = selectedImage.src;
            mainImage.alt = selectedImage.alt;
            if (!reduceMotion) {
                mainImage.classList.remove('product-gallery-image-enter');
                void mainImage.offsetWidth;
                mainImage.classList.add('product-gallery-image-enter');
            }
        }

        function showImage(index) {
            requestedIndex = (index + images.length) % images.length;
            const selectedIndex = requestedIndex;
            const selectedImage = images[selectedIndex];
            if (selectedIndex === activeIndex && mainImage.getAttribute('src') === selectedImage.src) return;

            const changeId = ++infoChangeId;
            if (galleryStatus) {
                galleryStatus.textContent = '';
                galleryStatus.classList.remove('is-visible');
            }

            const imageReady = new Promise(function (resolve, reject) {
                if (mainImage.getAttribute('src') === selectedImage.src) {
                    resolve();
                    return;
                }
                const preload = new Image();
                preload.onload = resolve;
                preload.onerror = function () {
                    reject(new Error('Product image could not be loaded: ' + selectedImage.src));
                };
                preload.src = selectedImage.src;
            });
            let detailsReady = Promise.resolve(originalProduct);
            if (!selectedImage.isCurrentProduct) {
                if (!productInfo || !selectedImage.href) {
                    detailsReady = Promise.reject(new Error('Product details are not linked to this gallery image.'));
                } else if (window.location.protocol === 'file:') {
                    const productMatch = selectedImage.href.match(/(?:^|\/)((?:robot|drone)-\d+)\.html(?:[?#].*)?$/i);
                    const productDetails = productMatch && productGalleryDetails[productMatch[1].toLowerCase()];
                    if (!productDetails) {
                        detailsReady = Promise.reject(new Error('Full local product details are not available for ' + selectedImage.href));
                    } else {
                        const fallbackSpecs = createElement('div', 'product-specs');
                        fallbackSpecs.appendChild(createElement('h3', '', productDetails.featuresHeading));
                        const featuresList = createElement('ul');
                        productDetails.features.forEach(function (feature) {
                            featuresList.appendChild(createElement('li', '', feature));
                        });
                        fallbackSpecs.appendChild(featuresList);
                        detailsReady = Promise.resolve({
                            title: productDetails.title,
                            description: productDetails.description,
                            specs: fallbackSpecs,
                            pricing: null,
                            catalogProduct: getProductByPath(selectedImage.href),
                            pageTitle: productDetails.title + ' | Hero\'s Intelligent'
                        });
                    }
                } else {
                    productInfo.setAttribute('aria-busy', 'true');
                    detailsReady = loadProductInfo(selectedImage.href);
                }
            }

            Promise.all([imageReady, detailsReady]).then(function (result) {
                if (changeId !== infoChangeId) return;
                activeIndex = selectedIndex;
                requestedIndex = activeIndex;
                updateProductInfo(result[1]);
                transitionProductImage(selectedImage);
                imageArea.querySelectorAll('.product-gallery-thumb').forEach(function (thumb, thumbIndex) {
                    thumb.classList.toggle('is-active', thumbIndex === activeIndex);
                    thumb.setAttribute('aria-pressed', String(thumbIndex === activeIndex));
                });
                const activeThumb = imageArea.querySelectorAll('.product-gallery-thumb')[activeIndex];
                if (activeThumb) {
                    const reduceMotion = window.matchMedia &&
                        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    activeThumb.scrollIntoView({
                        behavior: reduceMotion ? 'auto' : 'smooth',
                        block: 'nearest',
                        inline: 'nearest'
                    });
                }
                updateGalleryCount();
            }).catch(function (error) {
                if (changeId !== infoChangeId) return;
                requestedIndex = activeIndex;
                if (productInfo) productInfo.removeAttribute('aria-busy');
                console.error('Product gallery could not load the selected item; the current page was kept open.', error);
                if (galleryStatus) {
                    galleryStatus.textContent = 'Could not load this product. Please try again.';
                    galleryStatus.classList.add('is-visible');
                }
            });
        }

        function openPreview(source, alt) {
            let preview = document.querySelector('.image-preview');
            if (!preview) {
                preview = createElement('div', 'image-preview');
                preview.setAttribute('role', 'dialog');
                preview.setAttribute('aria-modal', 'true');
                preview.setAttribute('aria-label', 'Image preview');
                preview.previousFocus = null;
                const close = createElement('button', 'image-preview-close', '×');
                close.type = 'button';
                close.setAttribute('aria-label', 'Close image preview');
                const image = createElement('img', 'image-preview-content');
                const caption = createElement('p', 'image-preview-caption');
                preview.append(close, image, caption);
                document.body.appendChild(preview);
                const closePreview = function () {
                    preview.classList.remove('is-open');
                    if (preview.previousFocus) preview.previousFocus.focus();
                };
                close.addEventListener('click', closePreview);
                preview.addEventListener('click', function (event) {
                    if (event.target === preview) closePreview();
                });
                preview.closePreview = closePreview;
            }
            const previewImage = preview.querySelector('.image-preview-content');
            previewImage.src = source;
            previewImage.alt = alt;
            preview.querySelector('.image-preview-caption').textContent = alt;
            preview.previousFocus = document.activeElement;
            preview.classList.add('is-open');
            preview.querySelector('.image-preview-close').focus();
        }

        mainImage.tabIndex = 0;
        mainImage.setAttribute('role', 'button');
        mainImage.setAttribute('aria-label', 'Open image preview');
        mainImage.addEventListener('click', function () {
            openPreview(mainImage.src, mainImage.alt);
        });
        mainImage.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openPreview(mainImage.src, mainImage.alt);
            }
        });

        if (images.length > 1) {
            const gallery = createElement('div', 'product-gallery');
            imageArea.parentNode.insertBefore(gallery, imageArea);
            gallery.appendChild(imageArea);

            const controls = createElement('div', 'product-gallery-controls');
            const previous = createElement('button', 'product-gallery-arrow', '←');
            const next = createElement('button', 'product-gallery-arrow', '→');
            previous.type = next.type = 'button';
            previous.setAttribute('aria-label', 'Show previous product image');
            next.setAttribute('aria-label', 'Show next product image');
            const count = createElement('span', 'product-gallery-count');
            controls.append(previous, count, next);
            imageArea.appendChild(controls);
            galleryStatus = createElement('p', 'product-gallery-status');
            galleryStatus.setAttribute('role', 'status');
            galleryStatus.setAttribute('aria-live', 'polite');
            imageArea.appendChild(galleryStatus);

            const thumbnails = createElement('div', 'product-gallery-thumbnails');
            images.forEach(function (item, index) {
                const button = createElement('button', 'product-gallery-thumb');
                button.type = 'button';
                button.style.animationDelay = Math.min(index * 35, 280) + 'ms';
                button.setAttribute('aria-label', 'Show image: ' + item.alt);
                button.setAttribute('aria-pressed', String(index === activeIndex));
                const thumbnail = createElement('img');
                thumbnail.src = item.src;
                thumbnail.alt = '';
                if (index === activeIndex) button.classList.add('is-active');
                button.appendChild(thumbnail);
                button.addEventListener('click', function () { showImage(index); });
                thumbnails.appendChild(button);
            });
            gallery.appendChild(thumbnails);
            previous.addEventListener('click', function () { showImage(requestedIndex - 1); });
            next.addEventListener('click', function () { showImage(requestedIndex + 1); });
            updateGalleryCount = function () {
                count.textContent = (activeIndex + 1) + ' / ' + images.length;
            };
            updateGalleryCount();
        }
    }

    function setupSearch() {
        const tools = createElement('div', 'site-quick-tools');
        const assistantButton = createElement('button', 'site-assistant-launcher', 'AI Assistant');
        assistantButton.type = 'button';
        assistantButton.setAttribute('aria-expanded', 'false');
        assistantButton.setAttribute('aria-controls', 'site-assistant-dialog');
        assistantButton.setAttribute('aria-label', 'Open AI website guide');
        const searchButton = createElement('button', 'site-search-open site-search-nav-button');
        searchButton.type = 'button';
        searchButton.setAttribute('aria-label', 'Search this website');
        searchButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="5.8" stroke="currentColor" stroke-width="2.4"></circle><path d="m15.2 15.2 4.1 4.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"></path></svg>';
        tools.append(assistantButton, setupTheme());
        const navLinks = document.querySelector('nav .nav-links');
        const teamLink = navLinks && navLinks.querySelector('.cta-button');
        if (teamLink) teamLink.insertAdjacentElement('afterend', searchButton);
        else if (navLinks) navLinks.appendChild(searchButton);
        document.body.appendChild(tools);

        const assistantDialog = createElement('section', 'site-assistant-dialog');
        assistantDialog.id = 'site-assistant-dialog';
        assistantDialog.setAttribute('role', 'dialog');
        assistantDialog.setAttribute('aria-modal', 'false');
        assistantDialog.setAttribute('aria-label', 'AI website guide');
        const assistantPanel = createElement('div', 'site-assistant-panel');
        const assistantHeader = createElement('div', 'site-assistant-header');
        assistantHeader.appendChild(createElement('h2', '', 'Hero’s product guide'));
        const assistantClose = createElement('button', 'site-assistant-close', '×');
        assistantClose.type = 'button';
        assistantClose.setAttribute('aria-label', 'Close AI website guide');
        assistantHeader.appendChild(assistantClose);
        const assistantMessages = createElement('div', 'site-assistant-messages');
        assistantMessages.setAttribute('role', 'log');
        assistantMessages.setAttribute('aria-live', 'polite');
        const assistantForm = createElement('form', 'site-assistant-form');
        const assistantInput = createElement('input', 'site-assistant-input');
        assistantInput.type = 'text';
        assistantInput.placeholder = 'Ask about our robots, drones, or services…';
        assistantInput.setAttribute('aria-label', 'Ask the AI website guide');
        assistantInput.autocomplete = 'off';
        const assistantSend = createElement('button', 'site-assistant-send', 'Send');
        assistantSend.type = 'submit';
        assistantForm.append(assistantInput, assistantSend);
        assistantPanel.append(
            assistantHeader,
            assistantMessages,
            assistantForm,
            createElement('p', 'site-assistant-note', 'Offline guide · answers use information from this website only.')
        );
        assistantDialog.appendChild(assistantPanel);
        document.body.appendChild(assistantDialog);

        function addAssistantMessage(text, sender, source) {
            const message = createElement('div', 'site-assistant-message site-assistant-message-' + sender);
            message.appendChild(createElement('p', '', text));
            if (source) {
                const link = createElement('a', 'site-assistant-source', 'View ' + source.title);
                link.href = source.path;
                message.appendChild(link);
            }
            assistantMessages.appendChild(message);
            assistantMessages.scrollTop = assistantMessages.scrollHeight;
            return message;
        }

        addAssistantMessage(
            'Welcome! Ask me about our humanoid robots, drones, benefits, or services. I search this website locally and can’t answer general questions outside its content.',
            'guide'
        );

        let assistantCatalogPromise;
        function loadAssistantCatalog() {
            if (assistantCatalogPromise) return assistantCatalogPromise;
            if (window.location.protocol === 'file:') {
                assistantCatalogPromise = Promise.resolve(Object.keys(products).map(function (key) {
                    const details = productGalleryDetails[key];
                    if (!details) throw new Error('Local product details are not available for ' + key + '.');
                    return {
                        key: key,
                        product: products[key],
                        title: details.title,
                        description: details.description,
                        features: details.features
                    };
                }));
                return assistantCatalogPromise;
            }
            assistantCatalogPromise = Promise.allSettled(Object.keys(products).map(async function (key) {
                const response = await fetch(key + '.html');
                if (!response.ok) throw new Error(key + '.html returned ' + response.status);
                const html = await response.text();
                const page = new DOMParser().parseFromString(html, 'text/html');
                const info = page.querySelector('.product-detail-info');
                const title = info && info.querySelector('h1');
                const description = info && info.querySelector('.product-description');
                const features = info ? Array.from(info.querySelectorAll('.product-specs li')).map(function (item) {
                    return item.textContent.trim();
                }) : [];
                return {
                    key: key,
                    product: products[key],
                    title: title ? title.textContent.trim() : products[key].name,
                    description: description ? description.textContent.trim() : '',
                    features: features
                };
            })).then(function (results) {
                const failedCount = results.filter(function (result) {
                    return result.status === 'rejected';
                }).length;
                if (failedCount) console.warn(failedCount + ' product pages could not be loaded for the website guide.');
                return results.filter(function (result) {
                    return result.status === 'fulfilled';
                }).map(function (result) { return result.value; });
            });
            return assistantCatalogPromise;
        }

        const assistantUseCases = [
            {
                id: 'crop work',
                type: 'Drone',
                terms: ['agriculture', 'agricultural', 'farm', 'farming', 'crop', 'spray', 'spraying'],
                productKeys: ['drone-2']
            },
            {
                id: 'infrastructure inspection',
                type: 'Drone',
                terms: ['inspection', 'inspect', 'infrastructure', 'bridge', 'asset'],
                productKeys: ['drone-7', 'drone-9']
            },
            {
                id: 'surveying and mapping',
                type: 'Drone',
                terms: ['survey', 'surveying', 'mapping', 'map', 'photogrammetry', 'land', 'construction'],
                productKeys: ['drone-8', 'drone-9']
            },
            {
                id: 'humanoid robotics',
                type: 'Robot',
                terms: ['humanoid', 'bipedal', 'humanlike', 'human'],
                productKeys: ['robot-7', 'robot-8', 'robot-9']
            },
            {
                id: 'robotics research',
                type: 'Robot',
                terms: ['research', 'development', 'prototype', 'lab'],
                productKeys: ['robot-7', 'robot-8', 'robot-9']
            }
        ];
        const assistantProductAliases = {
            'robot-1': ['unitree g1', 'g1'],
            'robot-2': ['figure 02', 'figure 2'],
            'robot-3': ['walker s2'],
            'robot-4': ['tesla optimus', 'optimus'],
            'robot-5': ['walker tienkung', 'tienkung'],
            'robot-6': ['tesla bot'],
            'robot-7': ['agibot a2', 'agibot'],
            'robot-8': ['4ne-1', '4ne 1', 'neura robotics'],
            'robot-9': ['atlas'],
            'drone-1': ['mavic 4 pro', 'mavic'],
            'drone-2': ['agras t40', 'agras'],
            'drone-3': ['evo max 4t', 'autel evo'],
            'drone-4': ['skydio x10'],
            'drone-5': ['parrot anafi', 'anafi ai'],
            'drone-6': ['matrice 350'],
            'drone-7': ['inspection drone'],
            'drone-8': ['survey drone'],
            'drone-9': ['matrice 300']
        };
        const assistantStopWords = new Set([
            'a', 'about', 'an', 'and', 'are', 'best', 'can', 'do', 'does', 'for', 'give',
            'good', 'have', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'our',
            'please', 'recommend', 'show', 'suggest', 'tell', 'that', 'the', 'their', 'this',
            'to', 'want', 'what', 'which', 'with', 'you', 'your'
        ]);

        function answerFromSite(question) {
            const normalizedQuestion = question.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ');
            const terms = normalizedQuestion.split(/\s+/).filter(function (term) {
                return term.length > 1 && !assistantStopWords.has(term);
            });
            const productType = /\b(drone|drones|uav|uavs|aerial)\b/.test(normalizedQuestion) ? 'Drone' :
                (/\b(robot|robots|humanoid|humanoids)\b/.test(normalizedQuestion) ? 'Robot' : '');
            const asksForRecommendation = /\b(recommend|recommendation|suggest|best|suitable|right for|which should|which one|which (?:robot|drone)|what (?:robot|drone)|looking for)\b/.test(normalizedQuestion) ||
                Boolean(productType && /\b(for|to handle|to do)\b/.test(normalizedQuestion));
            const asksForList = /\b(list|show|all|available|options|catalog|catalogue)\b/.test(normalizedQuestion) ||
                /\bwhat (?:robots?|drones?)\b|\bwhat do you (?:have|offer)\b/.test(normalizedQuestion);
            const asksForPrice = /\b(price|cost|pricing|cheapest|lowest)\b|how much/.test(normalizedQuestion);
            const matchedUseCases = assistantUseCases.filter(function (useCase) {
                return useCase.terms.some(function (term) {
                    return new RegExp('\\b' + term + '\\b').test(normalizedQuestion);
                });
            });
            const namedMatches = Object.keys(assistantProductAliases).reduce(function (matches, key) {
                assistantProductAliases[key].forEach(function (alias) {
                    const pattern = new RegExp('\\b' + alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+') + '\\b');
                    if (pattern.test(normalizedQuestion)) matches.push({ key: key, alias: alias });
                });
                return matches;
            }, []).sort(function (a, b) { return b.alias.length - a.alias.length; });
            const namedKey = namedMatches.length ? namedMatches[0].key : '';

            if (!terms.length && !productType) {
                return { text: 'Ask about a robot or drone, a specific model, or a task such as crop spraying, inspection, or mapping.' };
            }

            return loadAssistantCatalog().then(function (catalog) {
                if (!catalog.length) throw new Error('No product detail pages could be loaded.');
                const productsOfType = catalog.filter(function (item) {
                    return !productType || item.product.type === productType;
                });
                if (asksForList && productType) {
                    return {
                        text: 'These ' + (productType === 'Drone' ? 'drones' : 'robots') +
                            (productsOfType.length ? ' are listed on the site. Open a product page to review its details.' :
                                ' could not be loaded from the site right now. Please try again later.'),
                        products: productsOfType
                    };
                }

                if (asksForPrice && namedKey) {
                    const item = catalog.find(function (productItem) { return productItem.key === namedKey; });
                    if (!item) {
                        return { text: 'I found that model in the catalog, but its product details are unavailable right now.' };
                    }
                    return {
                        text: item.title + ' has an illustrative estimate of ' + formatPrice(item.product.price) +
                            '. This is not a confirmed quote; the product page says to contact the team for pricing.',
                        source: { title: item.title, path: item.key + '.html' }
                    };
                }
                if (asksForPrice && productType) {
                    const cheapest = productsOfType.slice().sort(function (a, b) {
                        return a.product.price - b.product.price;
                    })[0];
                    if (!cheapest) {
                        return { text: 'I couldn’t load the ' + productType.toLowerCase() + ' price information right now.' };
                    }
                    return {
                        text: 'The lowest illustrative estimate listed for a ' + productType.toLowerCase() +
                            ' is ' + cheapest.title + ' at ' + formatPrice(cheapest.product.price) +
                            '. Estimates are not confirmed quotes.',
                        source: { title: cheapest.title, path: cheapest.key + '.html' }
                    };
                }

                if (namedKey) {
                    const item = catalog.find(function (productItem) { return productItem.key === namedKey; });
                    if (!item) {
                        return { text: 'I found that model in the catalog, but its product details are unavailable right now.' };
                    }
                    if (productType && item.product.type !== productType) {
                        return {
                            text: item.title + ' is listed as a ' + item.product.type.toLowerCase() +
                                ', not a ' + productType.toLowerCase() + '. Tell me what you need the ' +
                                productType.toLowerCase() + ' to do and I’ll match it to the site’s descriptions.'
                        };
                    }
                    const details = [item.description].concat(item.features).filter(Boolean).join(' ');
                    return {
                        text: details ? item.title + ': ' + details :
                            'I found ' + item.title + ' in the catalog. Open its product page for details.',
                        source: { title: item.title, path: item.key + '.html' }
                    };
                }

                if (asksForRecommendation && productType && !matchedUseCases.length) {
                    return {
                        text: productType === 'Drone' ?
                            'I need the job or main requirement to recommend a drone. The site has options described for crop work, infrastructure inspection, and surveying/mapping. Which task do you need?' :
                            'I need the job or main requirement to recommend a robot. The site has information about humanoid platforms and robotics research, but not enough detail to reliably match every factory or automation task. What should the robot do?'
                    };
                }

                if (matchedUseCases.length) {
                    const matchingCategoryUseCases = matchedUseCases.filter(function (candidate) {
                        return !productType || candidate.type === productType;
                    });
                    if (!matchingCategoryUseCases.length) {
                        return {
                            text: 'That use case is described for ' + (matchedUseCases[0].type === 'Drone' ? 'drones' : 'robots') +
                                ' on this site, not for the ' + productType.toLowerCase() +
                                ' category. Would you like the matching ' + matchedUseCases[0].type.toLowerCase() + ' options instead?'
                        };
                    }
                    const recommendations = catalog.filter(function (item) {
                        return matchingCategoryUseCases.some(function (useCase) {
                            return useCase.productKeys.includes(item.key);
                        });
                    });
                    return {
                        text: 'For ' + matchingCategoryUseCases.map(function (useCase) {
                            return useCase.id;
                        }).join(' and ') + ', these are the closest matches based on the product descriptions on this site:',
                        products: recommendations,
                        reasons: recommendations.map(function (item) {
                            const useCase = matchingCategoryUseCases.find(function (candidate) {
                                return candidate.productKeys.includes(item.key);
                            });
                            return item.key === 'drone-2' ? 'The page describes it for agricultural crop-spraying and farming operations.' :
                                item.key === 'drone-7' ? 'The page describes infrastructure/site inspection and documenting hard-to-reach locations.' :
                                    item.key === 'drone-8' ? 'The page describes aerial data capture, surveying, and mapping workflows.' :
                                        item.key === 'drone-9' ? 'The page describes enterprise inspection and surveying with compatible payloads.' :
                                            item.key === 'robot-7' ? 'The page describes a full-size humanoid platform for embodied-AI research and development.' :
                                                item.key === 'robot-8' ? 'The page describes cognitive robotics, perception, and interaction with people and surroundings.' :
                                                    useCase && useCase.id === 'humanoid robotics' ?
                                                        'The page describes a humanoid research platform focused on dynamic movement and complex environments.' :
                                                        'The product page describes this platform for robotics research and development.';
                        })
                    };
                }

                if (asksForRecommendation) {
                    return {
                        text: 'I couldn’t match that requirement to a product description on this site, so I don’t want to guess. Tell me whether you need a drone or robot and what job it should do.'
                    };
                }

                if (terms.length) {
                    const ranked = catalog.map(function (item) {
                        const searchable = (item.title + ' ' + item.description + ' ' + item.features.join(' ')).toLowerCase();
                        const score = terms.reduce(function (total, term) {
                            return total + (new RegExp('\\b' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(searchable) ? 1 : 0);
                        }, 0);
                        return { item: item, score: score };
                    }).filter(function (result) { return result.score > 0; })
                        .sort(function (a, b) { return b.score - a.score; });
                    if (ranked.length) {
                        const best = ranked[0].item;
                        const details = [best.description].concat(best.features).filter(Boolean).join(' ');
                        return {
                            text: best.title + ': ' + (details || 'Open the product page for details.'),
                            source: { title: best.title, path: best.key + '.html' }
                        };
                    }
                }

                return {
                    text: 'I couldn’t find that in the product information on this site. Ask about a listed robot or drone, or describe a task such as crop spraying, inspection, or mapping.'
                };
            });
        }

        assistantButton.addEventListener('click', function () {
            assistantDialog.classList.add('is-open');
            assistantButton.setAttribute('aria-expanded', 'true');
            assistantInput.focus();
        });
        function closeAssistant() {
            assistantDialog.classList.remove('is-open');
            assistantButton.setAttribute('aria-expanded', 'false');
            assistantButton.focus();
        }
        assistantClose.addEventListener('click', closeAssistant);
        assistantForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const question = assistantInput.value.trim();
            if (!question || assistantSend.disabled) return;

            addAssistantMessage(question, 'user');
            assistantInput.value = '';
            assistantInput.disabled = true;
            assistantSend.disabled = true;
            const loadingMessage = addAssistantMessage('Searching this website…', 'guide');

            Promise.resolve(answerFromSite(question)).then(function (answer) {
                loadingMessage.remove();
                const message = addAssistantMessage(answer.text, 'guide', answer.source);
                    (answer.products || []).forEach(function (item, index) {
                        const link = createElement('a', 'site-assistant-source', item.title || item.product.name);
                    link.href = item.key + '.html';
                    message.appendChild(link);
                        const reason = answer.reasons && answer.reasons[index];
                        if (reason) message.appendChild(createElement('p', 'site-assistant-product-reason', reason));
                });
            }).catch(function (error) {
                console.error('The offline website guide could not search site pages.', error);
                loadingMessage.remove();
                addAssistantMessage('I couldn’t load the website information right now. Please try again in a moment.', 'guide');
            }).then(function () {
                assistantInput.disabled = false;
                assistantSend.disabled = false;
                assistantInput.focus();
            });
        });

        const dialog = createElement('div', 'site-search-dialog');
        dialog.setAttribute('role', 'dialog');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-label', 'Search website');
        const panel = createElement('div', 'site-search-panel');
        const header = createElement('div', 'site-search-header');
        const titleGroup = createElement('div');
        titleGroup.append(createElement('p', 'site-search-kicker', 'HERO’S INTELLIGENT / SEARCH'), createElement('h2', '', 'Find what you need'));
        const closeButton = createElement('button', 'site-search-close', '×');
        closeButton.type = 'button';
        closeButton.setAttribute('aria-label', 'Close search');
        header.append(titleGroup, closeButton);

        const searchField = createElement('label', 'site-search-field');
        const searchIcon = createElement('span', '', '⌕');
        searchIcon.setAttribute('aria-hidden', 'true');
        const input = createElement('input');
        input.type = 'search';
        input.placeholder = 'Search robots, drones, benefits, and more...';
        input.setAttribute('aria-label', 'Search website content');
        const shortcut = createElement('kbd', '', 'ESC');
        searchField.append(searchIcon, input, shortcut);

        const status = createElement('p', 'site-search-status', 'Search across products, benefits, and insights.');
        status.setAttribute('aria-live', 'polite');
        const results = createElement('div', 'site-search-results');
        panel.append(header, searchField, status, results);
        dialog.appendChild(panel);
        document.body.appendChild(dialog);

        let indexPromise;
        let debounceTimer;
        let previousFocus;
        let searchGeneration = 0;
        function closeSearch() {
            dialog.classList.remove('is-open');
            if (previousFocus) previousFocus.focus();
        }

        function loadIndex() {
            if (indexPromise) return indexPromise;
            if (window.location.protocol === 'file:') {
                indexPromise = Promise.resolve(pagePaths.map(function (path) {
                    const product = getProductByPath(path);
                    const useCaseTerms = product ? assistantUseCases.filter(function (useCase) {
                        return useCase.productKeys.includes(path.replace(/\.html$/i, ''));
                    }).reduce(function (terms, useCase) {
                        return terms.concat(useCase.terms);
                    }, []) : [];
                    const pageName = path.replace(/\.html$/i, '').replace(/[-_]+/g, ' ');
                    const title = product ? product.name : (path.toLowerCase() === 'benifits.html' ? 'Benefits' : pageName);
                    let content = product ?
                        product.type + ' ' + product.name + ' ' + useCaseTerms.join(' ') :
                        pageName + ' robotics robots drones benefits automation';
                    if (/^benefit-\d+\.html$/i.test(path) || path.toLowerCase() === 'benifits.html') {
                        content += ' workplace safety productivity efficiency business';
                    }
                    return {
                        status: 'fulfilled',
                        value: { title: title, path: path, content: content }
                    };
                }));
                return indexPromise;
            }
            indexPromise = Promise.allSettled(pagePaths.map(async function (path) {
                const response = await fetch(path);
                if (!response.ok) throw new Error(path + ' returned ' + response.status);
                const html = await response.text();
                const page = new DOMParser().parseFromString(html, 'text/html');
                page.querySelectorAll('nav, footer, script, style, .site-quick-tools').forEach(function (element) { element.remove(); });
                const content = (page.querySelector('main') || page.body).textContent.replace(/\s+/g, ' ').trim();
                return {
                    title: page.title.replace(/\s*\|\s*Hero's Intelligent/i, '').trim() || path.replace(/\.html$/i, ''),
                    path: path,
                    content: content
                };
            }));
            return indexPromise;
        }

        function renderResults(items) {
            results.replaceChildren();
            items.slice(0, 10).forEach(function (item) {
                const link = createElement('a', 'site-search-result');
                link.href = item.path;
                const title = createElement('span', 'site-search-result-title', item.title);
                const excerpt = createElement('span', 'site-search-result-excerpt', item.content.slice(0, 180) + (item.content.length > 180 ? '…' : ''));
                const arrow = createElement('span', 'site-search-result-arrow', '→');
                arrow.setAttribute('aria-hidden', 'true');
                link.append(title, excerpt, arrow);
                link.addEventListener('click', closeSearch);
                results.appendChild(link);
            });
        }

        async function runSearch() {
            const generation = ++searchGeneration;
            const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
            results.replaceChildren();
            if (!terms.length) {
                status.textContent = 'Search across products, benefits, and insights.';
                return;
            }
            if (terms.some(function (term) { return term.length < 2; })) {
                status.textContent = 'Enter at least 2 characters for each search term.';
                return;
            }
            status.textContent = 'Searching the website…';
            const pages = await loadIndex();
            if (generation !== searchGeneration) return;
            const available = pages.filter(function (result) { return result.status === 'fulfilled'; }).map(function (result) { return result.value; });
            const failedCount = pages.length - available.length;
            const matches = available.filter(function (page) {
                const searchable = (page.title + ' ' + page.content).toLowerCase();
                return terms.every(function (term) { return searchable.includes(term); });
            }).sort(function (a, b) {
                const aTitle = a.title.toLowerCase();
                const bTitle = b.title.toLowerCase();
                const aScore = terms.reduce(function (score, term) { return score + (aTitle.includes(term) ? 2 : 0); }, 0);
                const bScore = terms.reduce(function (score, term) { return score + (bTitle.includes(term) ? 2 : 0); }, 0);
                return bScore - aScore;
            });
            if (failedCount) console.warn(failedCount + ' site pages could not be indexed for search.');
            if (!matches.length) {
                status.textContent = failedCount ? 'No matching results. Some pages could not be indexed; check the browser console for details.' : 'No results found. Try another product, topic, or keyword.';
                return;
            }
            status.textContent = matches.length + ' matching ' + (matches.length === 1 ? 'page' : 'pages') + (failedCount ? ' (some pages could not be indexed).' : '.');
            renderResults(matches);
        }

        searchButton.addEventListener('click', function () {
            previousFocus = document.activeElement;
            dialog.classList.add('is-open');
            input.focus();
        });
        closeButton.addEventListener('click', closeSearch);
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) closeSearch();
        });
        input.addEventListener('input', function () {
            window.clearTimeout(debounceTimer);
            debounceTimer = window.setTimeout(runSearch, 180);
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === '/' && !dialog.classList.contains('is-open') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
                event.preventDefault();
                searchButton.click();
            }
            if (event.key === 'Escape' && dialog.classList.contains('is-open')) closeSearch();
            if (event.key === 'Escape' && assistantDialog.classList.contains('is-open')) closeAssistant();
        });
    }

    protectPage();

    document.addEventListener('DOMContentLoaded', function () {
        setupLoginSessionNotice();
        setupProductPrices();
        setupFooterAccountLink();
        setupMenu();
        setupForms();
        setupCartQuotePrefill();
        setupProductCatalogSearch();
        setupMotion();
        setupImageGallery();
        setupSearch();
    });
})();
