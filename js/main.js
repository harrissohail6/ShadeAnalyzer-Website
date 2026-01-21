/**
 * Shade Analyzer - Main JavaScript
 * Interactive functionality for the Shade Analyzer website
 */

(function() {
    'use strict';

    // ========================================
    // Interactive Leaf Bed - Hero Background
    // ========================================
    class InteractiveLeafBed {
        constructor() {
            this.canvas = null;
            this.ctx = null;
            this.leaves = [];
            this.mouse = { x: -1000, y: -1000, radius: 100 };
            this.leafCount = 150;
            this.animationId = null;
            this.hero = null;

            // Leaf shapes as path data
            this.leafShapes = [
                // Simple oval leaf
                { type: 'oval', width: 25, height: 40 },
                // Pointed leaf
                { type: 'pointed', width: 20, height: 35 },
                // Round leaf
                { type: 'round', width: 30, height: 30 },
                // Small sprout
                { type: 'sprout', width: 15, height: 25 },
                // Heart leaf
                { type: 'heart', width: 22, height: 28 }
            ];

            // Color palette - various greens
            this.colors = [
                { fill: '#34D399', stroke: '#059669' },  // Emerald
                { fill: '#6EE7B7', stroke: '#10B981' },  // Light green
                { fill: '#A7F3D0', stroke: '#34D399' },  // Pale green
                { fill: '#10B981', stroke: '#047857' },  // Deep green
                { fill: '#4ADE80', stroke: '#22C55E' },  // Bright green
                { fill: '#86EFAC', stroke: '#4ADE80' },  // Soft green
                { fill: '#BBF7D0', stroke: '#86EFAC' },  // Very light
                { fill: '#22C55E', stroke: '#16A34A' },  // Vibrant
            ];

            this.init();
        }

        init() {
            // Skip on mobile for performance
            if (window.innerWidth < 768) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            this.hero = document.querySelector('.hero');
            if (!this.hero) return;

            this.createCanvas();
            this.createLeaves();
            this.bindEvents();
            this.animate();
        }

        createCanvas() {
            this.canvas = document.createElement('canvas');
            this.canvas.className = 'leaf-bed-canvas';
            this.canvas.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 0;
            `;
            this.canvas.setAttribute('aria-hidden', 'true');

            // Insert as first child of hero
            this.hero.insertBefore(this.canvas, this.hero.firstChild);

            this.ctx = this.canvas.getContext('2d');
            this.resize();
        }

        resize() {
            const rect = this.hero.getBoundingClientRect();
            this.canvas.width = rect.width;
            this.canvas.height = rect.height;

            // Adjust leaf count based on screen size
            this.leafCount = Math.floor((rect.width * rect.height) / 8000);
            this.leafCount = Math.max(80, Math.min(200, this.leafCount));

            // Recreate leaves on resize
            if (this.leaves.length > 0) {
                this.createLeaves();
            }
        }

        createLeaves() {
            this.leaves = [];

            for (let i = 0; i < this.leafCount; i++) {
                this.leaves.push(this.createLeaf());
            }

            // Sort by size for depth effect (smaller = further back)
            this.leaves.sort((a, b) => a.scale - b.scale);
        }

        createLeaf(x, y) {
            const shape = this.leafShapes[Math.floor(Math.random() * this.leafShapes.length)];
            const color = this.colors[Math.floor(Math.random() * this.colors.length)];
            const scale = 0.4 + Math.random() * 0.8;

            return {
                x: x !== undefined ? x : Math.random() * this.canvas.width,
                y: y !== undefined ? y : Math.random() * this.canvas.height,
                originX: x !== undefined ? x : 0,
                originY: y !== undefined ? y : 0,
                vx: 0,
                vy: 0,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                targetRotation: Math.random() * Math.PI * 2,
                scale: scale,
                shape: shape,
                color: color,
                opacity: 0.6 + Math.random() * 0.4,
                swayOffset: Math.random() * Math.PI * 2,
                swaySpeed: 0.5 + Math.random() * 1,
                swayAmount: 2 + Math.random() * 3,
                // Physics
                friction: 0.92,
                returnSpeed: 0.03,
                pushed: false
            };
        }

        bindEvents() {
            // Mouse move on hero section
            this.hero.addEventListener('mousemove', (e) => {
                const rect = this.hero.getBoundingClientRect();
                this.mouse.x = e.clientX - rect.left;
                this.mouse.y = e.clientY - rect.top;
            });

            this.hero.addEventListener('mouseleave', () => {
                this.mouse.x = -1000;
                this.mouse.y = -1000;
            });

            // Touch support
            this.hero.addEventListener('touchmove', (e) => {
                const rect = this.hero.getBoundingClientRect();
                const touch = e.touches[0];
                this.mouse.x = touch.clientX - rect.left;
                this.mouse.y = touch.clientY - rect.top;
            });

            this.hero.addEventListener('touchend', () => {
                this.mouse.x = -1000;
                this.mouse.y = -1000;
            });

            // Resize handler
            window.addEventListener('resize', () => {
                this.resize();
            });

            // Visibility change - pause when not visible
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    cancelAnimationFrame(this.animationId);
                } else {
                    this.animate();
                }
            });
        }

        drawLeaf(leaf) {
            const ctx = this.ctx;
            ctx.save();

            ctx.translate(leaf.x, leaf.y);
            ctx.rotate(leaf.rotation);
            ctx.scale(leaf.scale, leaf.scale);
            ctx.globalAlpha = leaf.opacity;

            const { shape, color } = leaf;

            ctx.fillStyle = color.fill;
            ctx.strokeStyle = color.stroke;
            ctx.lineWidth = 1.5;

            ctx.beginPath();

            switch (shape.type) {
                case 'oval':
                    // Oval leaf with pointed tip
                    ctx.moveTo(0, -shape.height / 2);
                    ctx.bezierCurveTo(
                        shape.width / 2, -shape.height / 3,
                        shape.width / 2, shape.height / 3,
                        0, shape.height / 2
                    );
                    ctx.bezierCurveTo(
                        -shape.width / 2, shape.height / 3,
                        -shape.width / 2, -shape.height / 3,
                        0, -shape.height / 2
                    );
                    break;

                case 'pointed':
                    // Sharp pointed leaf
                    ctx.moveTo(0, -shape.height / 2);
                    ctx.quadraticCurveTo(shape.width / 2, 0, 0, shape.height / 2);
                    ctx.quadraticCurveTo(-shape.width / 2, 0, 0, -shape.height / 2);
                    break;

                case 'round':
                    // Round leaf
                    ctx.ellipse(0, 0, shape.width / 2, shape.height / 2, 0, 0, Math.PI * 2);
                    break;

                case 'sprout':
                    // Small sprout/seedling
                    ctx.moveTo(0, shape.height / 2);
                    ctx.quadraticCurveTo(-shape.width / 2, -shape.height / 4, 0, -shape.height / 2);
                    ctx.quadraticCurveTo(shape.width / 2, -shape.height / 4, 0, shape.height / 2);
                    break;

                case 'heart':
                    // Heart-shaped leaf
                    ctx.moveTo(0, shape.height / 2);
                    ctx.bezierCurveTo(
                        -shape.width / 2, shape.height / 4,
                        -shape.width / 2, -shape.height / 4,
                        0, -shape.height / 3
                    );
                    ctx.bezierCurveTo(
                        shape.width / 2, -shape.height / 4,
                        shape.width / 2, shape.height / 4,
                        0, shape.height / 2
                    );
                    break;
            }

            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Draw leaf vein
            ctx.beginPath();
            ctx.strokeStyle = color.stroke;
            ctx.lineWidth = 1;
            ctx.globalAlpha = leaf.opacity * 0.5;
            ctx.moveTo(0, -shape.height / 2 + 5);
            ctx.lineTo(0, shape.height / 2 - 5);
            ctx.stroke();

            ctx.restore();
        }

        updateLeaf(leaf, time) {
            // Calculate distance from mouse
            const dx = this.mouse.x - leaf.x;
            const dy = this.mouse.y - leaf.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Mouse interaction - push leaves away
            if (distance < this.mouse.radius) {
                const force = (this.mouse.radius - distance) / this.mouse.radius;
                const angle = Math.atan2(dy, dx);

                // Push away from cursor
                leaf.vx -= Math.cos(angle) * force * 8;
                leaf.vy -= Math.sin(angle) * force * 8;

                // Spin when pushed
                leaf.rotationSpeed = (Math.random() - 0.5) * 0.3;
                leaf.pushed = true;
                leaf.opacity = Math.min(1, leaf.opacity + 0.1);
            }

            // Apply velocity
            leaf.x += leaf.vx;
            leaf.y += leaf.vy;

            // Apply friction
            leaf.vx *= leaf.friction;
            leaf.vy *= leaf.friction;

            // Gentle return to original area (not exact position for organic feel)
            if (leaf.pushed && Math.abs(leaf.vx) < 0.1 && Math.abs(leaf.vy) < 0.1) {
                leaf.pushed = false;
            }

            // Natural sway animation
            const sway = Math.sin(time * 0.001 * leaf.swaySpeed + leaf.swayOffset) * leaf.swayAmount;
            if (!leaf.pushed) {
                leaf.x += sway * 0.05;
            }

            // Rotation
            leaf.rotation += leaf.rotationSpeed;
            leaf.rotationSpeed *= 0.98; // Slow down rotation

            // Keep leaves in bounds with wrapping
            const padding = 50;
            if (leaf.x < -padding) leaf.x = this.canvas.width + padding;
            if (leaf.x > this.canvas.width + padding) leaf.x = -padding;
            if (leaf.y < -padding) leaf.y = this.canvas.height + padding;
            if (leaf.y > this.canvas.height + padding) leaf.y = -padding;

            // Gradually restore opacity
            if (leaf.opacity > 0.6 + Math.random() * 0.4) {
                leaf.opacity -= 0.01;
            }
        }

        animate() {
            const time = performance.now();

            // Clear canvas
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            // Update and draw leaves
            for (const leaf of this.leaves) {
                this.updateLeaf(leaf, time);
                this.drawLeaf(leaf);
            }

            // Draw subtle glow around cursor
            if (this.mouse.x > 0 && this.mouse.y > 0) {
                const gradient = this.ctx.createRadialGradient(
                    this.mouse.x, this.mouse.y, 0,
                    this.mouse.x, this.mouse.y, this.mouse.radius
                );
                gradient.addColorStop(0, 'rgba(52, 211, 153, 0.15)');
                gradient.addColorStop(0.5, 'rgba(52, 211, 153, 0.05)');
                gradient.addColorStop(1, 'transparent');

                this.ctx.fillStyle = gradient;
                this.ctx.beginPath();
                this.ctx.arc(this.mouse.x, this.mouse.y, this.mouse.radius, 0, Math.PI * 2);
                this.ctx.fill();
            }

            this.animationId = requestAnimationFrame(() => this.animate());
        }

        destroy() {
            cancelAnimationFrame(this.animationId);
            if (this.canvas && this.canvas.parentNode) {
                this.canvas.parentNode.removeChild(this.canvas);
            }
        }
    }

    // Initialize leaf bed
    let leafBed = null;

    function initLeafBed() {
        if (leafBed) leafBed.destroy();
        leafBed = new InteractiveLeafBed();
    }

    // ========================================
    // Custom Cursor for Hero Section
    // ========================================
    function initCustomCursor() {
        if (window.innerWidth < 768) return;

        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Create custom cursor element
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.innerHTML = `
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="rgba(52, 211, 153, 0.6)" stroke-width="2" fill="none"/>
                <circle cx="20" cy="20" r="12" stroke="rgba(52, 211, 153, 0.4)" stroke-width="1" fill="none"/>
                <circle cx="20" cy="20" r="4" fill="rgba(52, 211, 153, 0.8)"/>
            </svg>
        `;
        cursor.style.cssText = `
            position: fixed;
            pointer-events: none;
            z-index: 10001;
            transform: translate(-50%, -50%);
            opacity: 0;
            transition: opacity 0.3s ease, transform 0.1s ease;
            mix-blend-mode: screen;
        `;
        document.body.appendChild(cursor);

        // Track cursor position
        let cursorX = 0, cursorY = 0;
        let targetX = 0, targetY = 0;

        hero.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
        });

        hero.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        hero.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
        });

        // Smooth cursor follow
        function animateCursor() {
            cursorX += (targetX - cursorX) * 0.15;
            cursorY += (targetY - cursorY) * 0.15;

            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;

            requestAnimationFrame(animateCursor);
        }

        animateCursor();
    }

    // ========================================
    // Mobile Navigation
    // ========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const header = document.getElementById('header');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', isOpen);
            mobileToggle.classList.toggle('active', isOpen);
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
                navLinks.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileToggle.classList.remove('active');
            }
        });
    }

    // ========================================
    // Header Scroll Effect
    // ========================================
    let lastScrollY = window.scrollY;

    function handleScroll() {
        const currentScrollY = window.scrollY;

        if (header) {
            // Add scrolled class for styling
            if (currentScrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ========================================
    // FAQ Accordion
    // ========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question && answer) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.toggle('open');
                question.setAttribute('aria-expanded', isOpen);

                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('open')) {
                        otherItem.classList.remove('open');
                        otherItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
                    }
                });
            });
        }
    });

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(animateOnScroll, observerOptions);

    // Add animation class to elements
    const animateElements = document.querySelectorAll(
        '.pain-card, .step-card, .feature-card, .review-card, .faq-item'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        scrollObserver.observe(el);
    });

    // Add visible styles
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // ========================================
    // Counter Animation
    // ========================================
    function animateCounter(element, target, suffix = '', duration = 2000) {
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const current = Math.floor(start + (target - start) * easeProgress);

            element.textContent = current.toLocaleString() + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Observe counter elements
    const counterElements = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const originalText = entry.target.textContent;
                const target = parseInt(originalText.replace(/[^0-9]/g, ''), 10);
                const suffix = originalText.replace(/[0-9,]/g, ''); // Get any non-numeric characters like %
                if (target) {
                    animateCounter(entry.target, target, suffix);
                }
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));

    // ========================================
    // Light Meter Animation (Hero)
    // ========================================
    const meterValue = document.querySelector('.value-number');
    if (meterValue) {
        let currentValue = 847;
        const minValue = 820;
        const maxValue = 870;

        setInterval(() => {
            // Random fluctuation to simulate real readings
            const fluctuation = Math.random() * 10 - 5;
            currentValue = Math.max(minValue, Math.min(maxValue, currentValue + fluctuation));
            meterValue.textContent = Math.round(currentValue);
        }, 2000);
    }

    // ========================================
    // Floating Tags Animation Enhancement
    // ========================================
    const floatingTags = document.querySelectorAll('.floating-tags .tag');
    floatingTags.forEach((tag, index) => {
        tag.style.animationDelay = `${index * 0.5}s`;
    });

    // ========================================
    // Button Ripple Effect
    // ========================================
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            ripple.addEventListener('animationend', () => ripple.remove());
        });
    });

    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // ========================================
    // Parallax Effect for Light Orbs
    // ========================================
    const orbs = document.querySelectorAll('.orb');

    function handleParallax(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 10;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            orb.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    // Only on desktop
    if (window.innerWidth > 1024) {
        document.addEventListener('mousemove', handleParallax);
    }

    // ========================================
    // Product Showcase Hover Effect
    // ========================================
    const productCard = document.querySelector('.product-card');
    if (productCard) {
        productCard.addEventListener('mousemove', (e) => {
            const rect = productCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            productCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        productCard.addEventListener('mouseleave', () => {
            productCard.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    }

    // ========================================
    // Form Validation (for future checkout)
    // ========================================
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });

            if (!isValid) {
                e.preventDefault();
            }
        });
    });

    // ========================================
    // Scroll Progress Indicator (Optional)
    // ========================================
    function createScrollProgress() {
        const progress = document.createElement('div');
        progress.className = 'scroll-progress';
        progress.innerHTML = '<div class="scroll-progress-bar"></div>';
        document.body.appendChild(progress);

        const progressBar = progress.querySelector('.scroll-progress-bar');

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = `${scrollPercent}%`;
        }, { passive: true });

        // Add styles
        const progressStyle = document.createElement('style');
        progressStyle.textContent = `
            .scroll-progress {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 3px;
                z-index: 9999;
                background: rgba(0, 0, 0, 0.1);
            }
            .scroll-progress-bar {
                height: 100%;
                width: 0;
                background: linear-gradient(90deg, #34D399, #059669);
                transition: width 0.1s ease;
            }
        `;
        document.head.appendChild(progressStyle);
    }

    // Uncomment to enable scroll progress
    // createScrollProgress();

    // ========================================
    // Lazy Loading Images
    // ========================================
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ========================================
    // Copy to Clipboard (for sharing)
    // ========================================
    window.copyToClipboard = function(text) {
        navigator.clipboard.writeText(text).then(() => {
            // Show success message
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.textContent = 'Copied to clipboard!';
            document.body.appendChild(toast);

            setTimeout(() => toast.classList.add('show'), 10);
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, 2000);
        });
    };

    // Toast styles
    const toastStyle = document.createElement('style');
    toastStyle.textContent = `
        .toast {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: #1F2937;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
        }
        .toast.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    `;
    document.head.appendChild(toastStyle);

    // ========================================
    // Performance: Reduce Motion for Users Who Prefer It
    // ========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        document.querySelectorAll('.orb, .leaf, .tag, .pulse-dot::after').forEach(el => {
            el.style.animation = 'none';
        });
    }

    // ========================================
    // Exit Intent Popup (Optional - Uncomment to enable)
    // ========================================
    /*
    let hasShownExitIntent = false;

    document.addEventListener('mouseout', (e) => {
        if (!hasShownExitIntent && e.clientY < 10) {
            hasShownExitIntent = true;
            // Show exit intent popup
            const popup = document.createElement('div');
            popup.className = 'exit-popup';
            popup.innerHTML = `
                <div class="exit-popup-content">
                    <button class="exit-popup-close">&times;</button>
                    <h3>Wait! Don't let your plants down!</h3>
                    <p>Get 10% off your Shade Analyzer with code: STAYGREEN</p>
                    <a href="#buy" class="btn btn-primary">Get My Discount</a>
                </div>
            `;
            document.body.appendChild(popup);

            setTimeout(() => popup.classList.add('show'), 10);

            popup.querySelector('.exit-popup-close').addEventListener('click', () => {
                popup.classList.remove('show');
                setTimeout(() => popup.remove(), 300);
            });

            popup.addEventListener('click', (e) => {
                if (e.target === popup) {
                    popup.classList.remove('show');
                    setTimeout(() => popup.remove(), 300);
                }
            });
        }
    });
    */

    // ========================================
    // Console Easter Egg
    // ========================================
    console.log('%c🌱 Shade Analyzer', 'font-size: 24px; font-weight: bold; color: #34D399;');
    console.log('%cHelping plants find their happy place since 2024', 'font-size: 14px; color: #6B7280;');
    console.log('%cBuilt with love for plant parents everywhere 💚', 'font-size: 12px; color: #059669;');

    // ========================================
    // Falling Leaves Animation
    // ========================================
    function createFallingLeaves() {
        // Respect reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        // Skip on mobile for performance
        if (window.innerWidth < 768) return;

        const container = document.createElement('div');
        container.className = 'falling-leaves';
        container.setAttribute('aria-hidden', 'true');
        document.body.appendChild(container);

        // Leaf SVG templates (different leaf shapes)
        const leafSVGs = [
            // Simple leaf
            `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2C12 2 4 10 4 16C4 20 7.6 22 12 22C16.4 22 20 20 20 16C20 10 12 2 12 2Z" fill="#34D399" opacity="0.7"/><path d="M12 6V18" stroke="#059669" stroke-width="1.5"/></svg>`,
            // Round leaf
            `<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="14" rx="8" ry="7" fill="#6EE7B7" opacity="0.6"/><path d="M12 7V21" stroke="#059669" stroke-width="1.5"/></svg>`,
            // Maple-style leaf
            `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2L8 8L2 10L6 14L4 22L12 18L20 22L18 14L22 10L16 8L12 2Z" fill="#A7F3D0" opacity="0.6"/></svg>`,
            // Heart leaf
            `<svg viewBox="0 0 24 24" fill="none"><path d="M12 21C12 21 3 14 3 9C3 5.5 6 3 9 3C10.5 3 12 4 12 4C12 4 13.5 3 15 3C18 3 21 5.5 21 9C21 14 12 21 12 21Z" fill="#10B981" opacity="0.5"/></svg>`,
            // Small sprout
            `<svg viewBox="0 0 24 24" fill="none"><path d="M12 22V12" stroke="#059669" stroke-width="2"/><path d="M12 12C12 12 8 8 8 5C8 3 10 2 12 4C14 2 16 3 16 5C16 8 12 12 12 12Z" fill="#34D399" opacity="0.7"/></svg>`
        ];

        const sizes = ['leaf--small', 'leaf--medium', 'leaf--large'];
        const colors = ['#34D399', '#6EE7B7', '#A7F3D0', '#10B981', '#D1FAE5'];

        function createLeaf() {
            const leaf = document.createElement('div');
            leaf.className = `leaf ${sizes[Math.floor(Math.random() * sizes.length)]}`;

            // Random horizontal position
            leaf.style.left = `${Math.random() * 100}%`;

            // Random animation duration (8-15 seconds)
            const duration = 8 + Math.random() * 7;
            leaf.style.animationDuration = `${duration}s`;

            // Random delay for staggered effect
            leaf.style.animationDelay = `${Math.random() * 2}s`;

            // Random leaf type
            leaf.innerHTML = leafSVGs[Math.floor(Math.random() * leafSVGs.length)];

            // Random color tint
            const svg = leaf.querySelector('svg');
            if (svg) {
                const paths = svg.querySelectorAll('path, ellipse');
                paths.forEach(path => {
                    if (Math.random() > 0.5) {
                        path.setAttribute('fill', colors[Math.floor(Math.random() * colors.length)]);
                    }
                });
            }

            container.appendChild(leaf);

            // Remove leaf after animation completes
            setTimeout(() => {
                leaf.remove();
            }, (duration + 2) * 1000);
        }

        // Create initial batch of leaves
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createLeaf(), i * 600);
        }

        // Continue creating leaves periodically
        setInterval(() => {
            if (document.visibilityState === 'visible') {
                createLeaf();
            }
        }, 3000);
    }

    // ========================================
    // Sunlight Sparkle Particles
    // ========================================
    function createSparkles() {
        // Respect reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.innerWidth < 768) return;

        const container = document.createElement('div');
        container.className = 'sparkle-container';
        container.setAttribute('aria-hidden', 'true');
        document.body.appendChild(container);

        function createSparkle() {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';

            // Position in upper portion of screen (like sunlight)
            sparkle.style.left = `${10 + Math.random() * 80}%`;
            sparkle.style.top = `${5 + Math.random() * 40}%`;

            // Random size
            const size = 4 + Math.random() * 8;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;

            // Random animation delay
            sparkle.style.animationDelay = `${Math.random() * 3}s`;

            container.appendChild(sparkle);

            // Remove after animation
            setTimeout(() => {
                sparkle.remove();
            }, 6000);
        }

        // Create sparkles periodically
        for (let i = 0; i < 8; i++) {
            setTimeout(() => createSparkle(), i * 400);
        }

        setInterval(() => {
            if (document.visibilityState === 'visible') {
                createSparkle();
            }
        }, 2000);
    }

    // ========================================
    // Hero Section Plant Decorations
    // ========================================
    function createHeroPlants() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const plantsContainer = document.createElement('div');
        plantsContainer.className = 'hero-plants';
        plantsContainer.setAttribute('aria-hidden', 'true');

        // Plant SVGs for corners
        const plantSVGs = [
            // Tall plant with multiple leaves
            `<svg width="60" height="120" viewBox="0 0 60 120" fill="none">
                <path d="M30 120V40" stroke="#059669" stroke-width="3"/>
                <path d="M30 80C30 80 15 70 10 55C5 40 15 30 30 45" fill="#34D399"/>
                <path d="M30 80C30 80 45 70 50 55C55 40 45 30 30 45" fill="#6EE7B7"/>
                <path d="M30 55C30 55 18 48 15 35C12 22 20 15 30 28" fill="#10B981"/>
                <path d="M30 55C30 55 42 48 45 35C48 22 40 15 30 28" fill="#34D399"/>
                <path d="M30 35C30 35 22 28 20 18C18 8 25 2 30 12C35 2 42 8 40 18C38 28 30 35 30 35" fill="#6EE7B7"/>
            </svg>`,
            // Fern-style plant
            `<svg width="50" height="100" viewBox="0 0 50 100" fill="none">
                <path d="M25 100V30" stroke="#047857" stroke-width="2"/>
                <path d="M25 85C15 80 8 70 5 60" stroke="#34D399" stroke-width="8" stroke-linecap="round"/>
                <path d="M25 85C35 80 42 70 45 60" stroke="#34D399" stroke-width="8" stroke-linecap="round"/>
                <path d="M25 65C18 62 12 55 10 48" stroke="#6EE7B7" stroke-width="6" stroke-linecap="round"/>
                <path d="M25 65C32 62 38 55 40 48" stroke="#6EE7B7" stroke-width="6" stroke-linecap="round"/>
                <path d="M25 48C20 46 15 42 14 36" stroke="#A7F3D0" stroke-width="4" stroke-linecap="round"/>
                <path d="M25 48C30 46 35 42 36 36" stroke="#A7F3D0" stroke-width="4" stroke-linecap="round"/>
                <circle cx="25" cy="25" r="8" fill="#10B981"/>
            </svg>`,
            // Succulent-style
            `<svg width="55" height="70" viewBox="0 0 55 70" fill="none">
                <ellipse cx="27.5" cy="55" rx="25" ry="12" fill="#065F46"/>
                <ellipse cx="27.5" cy="45" rx="20" ry="15" fill="#047857"/>
                <ellipse cx="27.5" cy="35" rx="16" ry="12" fill="#059669"/>
                <ellipse cx="27.5" cy="26" rx="12" ry="10" fill="#10B981"/>
                <ellipse cx="27.5" cy="18" rx="8" ry="8" fill="#34D399"/>
                <circle cx="27.5" cy="12" r="5" fill="#6EE7B7"/>
            </svg>`,
            // Simple grass/reed
            `<svg width="40" height="90" viewBox="0 0 40 90" fill="none">
                <path d="M10 90C10 90 8 60 12 30C14 15 10 5 10 5" stroke="#34D399" stroke-width="3" fill="none"/>
                <path d="M20 90C20 90 20 50 20 25C20 10 20 2 20 2" stroke="#10B981" stroke-width="3" fill="none"/>
                <path d="M30 90C30 90 32 55 28 28C26 12 30 3 30 3" stroke="#6EE7B7" stroke-width="3" fill="none"/>
            </svg>`
        ];

        // Create 4 plants at corners
        for (let i = 0; i < 4; i++) {
            const plant = document.createElement('div');
            plant.className = 'hero-plant';
            plant.innerHTML = plantSVGs[i % plantSVGs.length];
            plantsContainer.appendChild(plant);
        }

        hero.appendChild(plantsContainer);
    }

    // ========================================
    // Gradient Mesh Background
    // ========================================
    function createGradientMesh() {
        const mesh = document.createElement('div');
        mesh.className = 'gradient-mesh';
        mesh.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(mesh, document.body.firstChild);
    }

    // ========================================
    // Morphing Blob Backgrounds
    // ========================================
    function createBlobs() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.innerWidth < 768) return;

        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Create 2 blobs for hero section
        const blob1 = document.createElement('div');
        blob1.className = 'blob';
        blob1.style.cssText = 'top: -20%; right: -10%; animation-delay: 0s;';
        blob1.setAttribute('aria-hidden', 'true');

        const blob2 = document.createElement('div');
        blob2.className = 'blob';
        blob2.style.cssText = 'bottom: -20%; left: -10%; animation-delay: -4s;';
        blob2.setAttribute('aria-hidden', 'true');

        hero.appendChild(blob1);
        hero.appendChild(blob2);
    }

    // ========================================
    // Mouse Trail Effect (Subtle)
    // ========================================
    function createMouseTrail() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.innerWidth < 1024) return;

        const trail = [];
        const trailLength = 8;

        for (let i = 0; i < trailLength; i++) {
            const dot = document.createElement('div');
            dot.style.cssText = `
                position: fixed;
                width: ${12 - i}px;
                height: ${12 - i}px;
                background: rgba(52, 211, 153, ${0.3 - i * 0.03});
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transition: transform 0.1s ease;
                opacity: 0;
            `;
            dot.setAttribute('aria-hidden', 'true');
            document.body.appendChild(dot);
            trail.push({ el: dot, x: 0, y: 0 });
        }

        let mouseX = 0, mouseY = 0;
        let isMoving = false;
        let timeout;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            isMoving = true;
            trail.forEach(dot => dot.el.style.opacity = '1');

            clearTimeout(timeout);
            timeout = setTimeout(() => {
                isMoving = false;
                trail.forEach(dot => dot.el.style.opacity = '0');
            }, 500);
        });

        function animateTrail() {
            let x = mouseX;
            let y = mouseY;

            trail.forEach((dot, index) => {
                const nextDot = trail[index + 1] || trail[0];

                dot.x = x;
                dot.y = y;
                dot.el.style.left = `${dot.x - 6}px`;
                dot.el.style.top = `${dot.y - 6}px`;

                x += (nextDot.x - dot.x) * 0.35;
                y += (nextDot.y - dot.y) * 0.35;
            });

            requestAnimationFrame(animateTrail);
        }

        animateTrail();
    }

    // ========================================
    // Interactive Card Tilt (3D Effect)
    // ========================================
    function initCardTilt() {
        const cards = document.querySelectorAll('.pain-card, .feature-card, .step-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 15;
                const rotateY = (centerX - x) / 15;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    // ========================================
    // Magnetic Button Effect
    // ========================================
    function initMagneticButtons() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-large');

        buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.02)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0) scale(1)';
            });
        });
    }

    // ========================================
    // Text Scramble Effect for Stats
    // ========================================
    function scrambleText(element, finalText) {
        const chars = '0123456789';
        let iteration = 0;
        const interval = setInterval(() => {
            element.textContent = finalText
                .split('')
                .map((char, index) => {
                    if (index < iteration) {
                        return finalText[index];
                    }
                    if (char === ',' || char === '%' || char === '+' || char === '.') {
                        return char;
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            if (iteration >= finalText.length) {
                clearInterval(interval);
            }
            iteration += 1 / 2;
        }, 30);
    }

    // ========================================
    // Scroll Progress Indicator
    // ========================================
    function createScrollProgress() {
        const progress = document.createElement('div');
        progress.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--green-400), var(--yellow-400), var(--green-400));
            background-size: 200% 100%;
            animation: gradientMove 2s linear infinite;
            z-index: 10000;
            transition: width 0.1s ease;
        `;
        progress.setAttribute('aria-hidden', 'true');
        document.body.appendChild(progress);

        // Add gradient animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes gradientMove {
                0% { background-position: 0% 50%; }
                100% { background-position: 200% 50%; }
            }
        `;
        document.head.appendChild(style);

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progress.style.width = `${scrollPercent}%`;
        }, { passive: true });
    }

    // ========================================
    // Staggered Section Animations
    // ========================================
    function initStaggerAnimations() {
        const sections = document.querySelectorAll('.pain-cards, .steps-grid, .features-grid, .reviews-grid');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('stagger-children', 'visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        sections.forEach(section => observer.observe(section));
    }

    // ========================================
    // Floating Elements Random Movement
    // ========================================
    function initFloatingElements() {
        const tags = document.querySelectorAll('.tag');
        tags.forEach((tag, i) => {
            const classes = ['float-slow', 'float-medium', 'float-fast'];
            tag.classList.add(classes[i % classes.length]);
        });
    }

    // ========================================
    // Smooth Reveal for Sections
    // ========================================
    function initSmoothReveal() {
        const revealElements = document.querySelectorAll('.section-header, .solution-demo, .buy-card, .comparison-section');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            observer.observe(el);
        });
    }

    // ========================================
    // Button Click Burst Effect
    // ========================================
    function initButtonBurst() {
        const buttons = document.querySelectorAll('.btn-primary');

        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Create burst particles
                for (let i = 0; i < 8; i++) {
                    const particle = document.createElement('div');
                    const angle = (i / 8) * Math.PI * 2;
                    const velocity = 50 + Math.random() * 50;

                    particle.style.cssText = `
                        position: fixed;
                        left: ${e.clientX}px;
                        top: ${e.clientY}px;
                        width: 8px;
                        height: 8px;
                        background: ${i % 2 === 0 ? '#34D399' : '#FFD93D'};
                        border-radius: 50%;
                        pointer-events: none;
                        z-index: 10000;
                    `;
                    document.body.appendChild(particle);

                    const destX = Math.cos(angle) * velocity;
                    const destY = Math.sin(angle) * velocity;

                    particle.animate([
                        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                        { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
                    ], {
                        duration: 600,
                        easing: 'cubic-bezier(0, 0.55, 0.45, 1)'
                    }).onfinish = () => particle.remove();
                }
            });
        });
    }

    // ========================================
    // Number Highlight on Scroll
    // ========================================
    function initNumberHighlight() {
        const stats = document.querySelectorAll('.stat-number');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.textShadow = '0 0 60px rgba(52, 211, 153, 0.5)';
                    setTimeout(() => {
                        entry.target.style.textShadow = '0 0 40px rgba(52, 211, 153, 0.3)';
                    }, 1000);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));
    }

    // ========================================
    // Initialize All Animations on Load
    // ========================================
    function initAnimations() {
        // Add page loaded class for CSS animations
        document.body.classList.add('page-loaded');

        // Interactive Leaf Bed (Hero Background) - Main Feature!
        initLeafBed();
        initCustomCursor();

        // Core visual effects
        createGradientMesh();
        createBlobs();
        createFallingLeaves();
        createSparkles();
        createHeroPlants();

        // Interactive effects
        initCardTilt();
        initMagneticButtons();
        initFloatingElements();
        initButtonBurst();

        // Scroll-based effects
        createScrollProgress();
        initStaggerAnimations();
        initSmoothReveal();
        initNumberHighlight();

        // Testimonials carousel
        initTestimonialsCarousel();

        // Interactive state map
        initStateMap();

        // Optional: Mouse trail (can be intense, uncomment if desired)
        // createMouseTrail();
    }

    // ========================================
    // Testimonials Carousel
    // ========================================
    function initTestimonialsCarousel() {
        const track = document.getElementById('testimonials-track');
        const prevBtn = document.querySelector('.carousel-btn.prev');
        const nextBtn = document.querySelector('.carousel-btn.next');

        if (!track || !prevBtn || !nextBtn) return;

        const cardWidth = 336; // card width + gap
        let scrollPosition = 0;

        prevBtn.addEventListener('click', () => {
            scrollPosition = Math.max(0, scrollPosition - cardWidth);
            track.scrollTo({ left: scrollPosition, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            const maxScroll = track.scrollWidth - track.clientWidth;
            scrollPosition = Math.min(maxScroll, scrollPosition + cardWidth);
            track.scrollTo({ left: scrollPosition, behavior: 'smooth' });
        });

        // Update scroll position on manual scroll
        track.addEventListener('scroll', () => {
            scrollPosition = track.scrollLeft;
        });

        // Auto-scroll every 5 seconds
        let autoScrollInterval = setInterval(() => {
            const maxScroll = track.scrollWidth - track.clientWidth;
            if (scrollPosition >= maxScroll) {
                scrollPosition = 0;
            } else {
                scrollPosition += cardWidth;
            }
            track.scrollTo({ left: scrollPosition, behavior: 'smooth' });
        }, 5000);

        // Pause auto-scroll on hover
        track.addEventListener('mouseenter', () => {
            clearInterval(autoScrollInterval);
        });

        track.addEventListener('mouseleave', () => {
            autoScrollInterval = setInterval(() => {
                const maxScroll = track.scrollWidth - track.clientWidth;
                if (scrollPosition >= maxScroll) {
                    scrollPosition = 0;
                } else {
                    scrollPosition += cardWidth;
                }
                track.scrollTo({ left: scrollPosition, behavior: 'smooth' });
            }, 5000);
        });
    }

    // ========================================
    // Interactive State Map
    // ========================================
    function initStateMap() {
        const tooltip = document.getElementById('state-tooltip');
        const mapWrapper = document.querySelector('.usa-map-wrapper');
        const statePaths = document.querySelectorAll('.state-path');

        if (!tooltip || !mapWrapper || statePaths.length === 0) return;

        statePaths.forEach(state => {
            state.addEventListener('mouseenter', (e) => {
                // Get state data
                const stateName = state.dataset.state;
                const customers = state.dataset.customers;
                const rating = state.dataset.rating;
                const plants = state.dataset.plants;
                const quote = state.dataset.quote;

                // Update tooltip content
                tooltip.querySelector('.tooltip-state-name').textContent = stateName;
                tooltip.querySelector('.tooltip-rating').textContent = '★ ' + rating;
                tooltip.querySelectorAll('.tooltip-stat-number')[0].textContent = customers;
                tooltip.querySelectorAll('.tooltip-stat-number')[1].textContent = plants;
                tooltip.querySelector('.tooltip-quote').textContent = quote;

                // Position tooltip
                const rect = mapWrapper.getBoundingClientRect();
                const stateRect = state.getBoundingClientRect();

                let left = stateRect.left - rect.left + (stateRect.width / 2) - 120;
                let top = stateRect.top - rect.top - 220;

                // Keep tooltip within bounds
                if (left < 10) left = 10;
                if (left > rect.width - 260) left = rect.width - 260;
                if (top < 10) {
                    top = stateRect.bottom - rect.top + 10;
                }

                tooltip.style.left = left + 'px';
                tooltip.style.top = top + 'px';

                // Show tooltip
                tooltip.classList.add('visible');
            });

            state.addEventListener('mouseleave', () => {
                tooltip.classList.remove('visible');
            });
        });

        // Hide tooltip when mouse leaves map area
        mapWrapper.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
        });
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAnimations);
    } else {
        initAnimations();
    }

})();
