/* ==========================================
   ROSHNI NASA MUKTI KENDRA - INTERACTIVE SCRIPT
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Sticky Navbar Scroll Effect --- */
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- 2. Mobile Menu Navigation --- */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* --- 3. Scroll Reveal & Intersection Observer --- */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* --- 4. Stats Counter Animation --- */
    const statsBar = document.querySelector('.stats-bar');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const countUp = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds count up
            const stepTime = Math.abs(Math.floor(duration / target));
            let current = 0;

            const timer = setInterval(() => {
                current += Math.ceil(target / 100);
                if (current >= target) {
                    stat.innerText = target;
                    clearInterval(timer);
                } else {
                    stat.innerText = current;
                }
            }, stepTime);
        });
    };

    if (statsBar) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    countUp();
                    animated = true;
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsBar);
    }

    /* --- 5. Active Page Indicator & Preselection --- */
    let currentPath = window.location.pathname.split('/').pop() || 'index.html';
    if (currentPath.includes('\\')) {
        currentPath = currentPath.split('\\').pop();
    }
    currentPath = currentPath.split('?')[0].split('#')[0];

    navLinks.forEach(link => {
        link.classList.remove('active');
        let linkPath = link.getAttribute('href');
        if (linkPath) {
            linkPath = linkPath.split('?')[0].split('#')[0];
            if (linkPath === currentPath) {
                link.classList.add('active');
            }
        }
    });

    // Auto-select concern category from query params
    if (window.location.search) {
        const urlParams = new URLSearchParams(window.location.search);
        const concernParam = urlParams.get('concern');
        if (concernParam) {
            const concernInput = document.getElementById('concern');
            if (concernInput) {
                concernInput.value = concernParam;
                const formGroup = concernInput.closest('.form-group');
                if (formGroup) {
                    formGroup.classList.remove('invalid');
                }
            }
        }
    }

    /* --- 6. About Us Tab System --- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            btn.classList.add('active');
            const activePane = document.getElementById(targetTab);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });

    /* --- 6b. Hero Interactive Pillars System --- */
    const pillarBtns = document.querySelectorAll('.pillar-btn');
    const pillarPanes = document.querySelectorAll('.pillar-pane');

    pillarBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetPaneId = btn.getAttribute('data-target');

            pillarBtns.forEach(b => b.classList.remove('active'));
            pillarPanes.forEach(pane => pane.classList.remove('active'));

            btn.classList.add('active');
            const activePane = document.getElementById(targetPaneId);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });

    /* --- 7. Gallery Category Filtering --- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            // Set active button style
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter items with scale transitions
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400); // match CSS transitions duration
                }
            });
        });
    });

    /* --- 8. Contact Form Handling & Validation --- */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Name Validation
            const nameInput = document.getElementById('name');
            const nameGroup = nameInput.closest('.form-group');
            if (nameInput.value.trim() === '') {
                nameGroup.classList.add('invalid');
                isValid = false;
            } else {
                nameGroup.classList.remove('invalid');
            }

            // Phone Validation (must be 10 digits)
            const phoneInput = document.getElementById('phone');
            const phoneGroup = phoneInput.closest('.form-group');
            const phonePattern = /^[6-9]\d{9}$/;
            if (!phonePattern.test(phoneInput.value.trim())) {
                phoneGroup.classList.add('invalid');
                isValid = false;
            } else {
                phoneGroup.classList.remove('invalid');
            }

            // Email Validation (optional, but if filled must be correct)
            const emailInput = document.getElementById('email');
            const emailGroup = emailInput.closest('.form-group');
            if (emailInput.value.trim() !== '') {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailInput.value.trim())) {
                    emailGroup.classList.add('invalid');
                    isValid = false;
                } else {
                    emailGroup.classList.remove('invalid');
                }
            } else {
                emailGroup.classList.remove('invalid');
            }

            // Concern Validation
            const concernInput = document.getElementById('concern');
            const concernGroup = concernInput.closest('.form-group');
            if (concernInput.value === '') {
                concernGroup.classList.add('invalid');
                isValid = false;
            } else {
                concernGroup.classList.remove('invalid');
            }

            // Message Validation
            const messageInput = document.getElementById('message');
            const messageGroup = messageInput.closest('.form-group');
            if (messageInput.value.trim() === '') {
                messageGroup.classList.add('invalid');
                isValid = false;
            } else {
                messageGroup.classList.remove('invalid');
            }

            if (isValid) {
                const submitBtn = document.getElementById('form-submit-btn');
                const originalContent = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>Sending Query...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

                if (window.location.protocol === 'file:') {
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalContent;
                        alert("Local File Protocol Detected:\n\nYou opened this HTML file directly (file://). Browsers block form submissions. \n\nTo submit the form and receive emails, please open the website through a local server (e.g., http://localhost:3000/contact.html or VS Code Live Server) or a live hosted domain.");
                        contactForm.reset();
                    }, 1000);
                } else {
                    const formData = {
                        name: nameInput.value.trim(),
                        phone: phoneInput.value.trim(),
                        email: emailInput.value.trim() || 'Not Provided',
                        concern: concernInput.value,
                        message: messageInput.value.trim(),
                        _subject: `New Inquiry from Roshni Foundation Website - ${nameInput.value.trim()}`,
                        _captcha: "false"
                    };

                    fetch("https://formsubmit.co/ajax/roshninashamuktikendra@gmail.com", {
                        method: "POST",
                        headers: { 
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },
                        body: JSON.stringify(formData)
                    })
                    .then(response => {
                        if (response.ok) {
                            return response.json();
                        }
                        throw new Error('FormSubmit delivery error');
                    })
                    .then(data => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalContent;

                        // Trigger Success Toast
                        showToast();

                        contactForm.reset();
                    })
                    .catch(error => {
                        console.error('Submission error:', error);
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalContent;
                        alert("Failed to submit form. Please check your internet connection and try again.");
                    });
                }
            }
        });

        // Clear invalid classes on input change
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('invalid');
            });
            if (input.tagName === 'SELECT') {
                input.addEventListener('change', () => {
                    input.closest('.form-group').classList.remove('invalid');
                });
            }
        });
    }

    const showToast = () => {
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 5000); // Active for 5s
    };
});

/* ==========================================
   GLOBAL INTERACTION FUNCTIONS (MODALS & MAP)
   ========================================== */

/* --- A. Service Details Database & Modal Functions --- */
const serviceDetailsDb = {
    detox: {
        title: "Medical Detoxification",
        icon: "fa-briefcase-medical",
        desc: "Our medical detoxification program is the crucial first step towards recovery. Under the supervision of certified doctors and psychiatrists, patients undergo a safe and comfortable withdrawal process that cleanses the body of chemical toxins.",
        bullets: [
            "24/7 medical supervision and vital monitoring.",
            "Tailored medication plans to manage withdrawal symptoms safely.",
            "Highly secure, comfortable, and clean environments.",
            "Post-detox transitional counseling and psychological preparation."
        ]
    },
    therapy: {
        title: "Psychotherapy & CBT",
        icon: "fa-comments",
        desc: "Psychological counseling is the core of our long-term recovery strategy. We aim to identify and heal the mental roots of addiction, replacing destructive habits with mindful coping mechanisms.",
        bullets: [
            "Cognitive Behavioral Therapy (CBT) for trigger identification.",
            "One-on-one personal counseling sessions with senior psychologists.",
            "Dynamic group therapy sessions focusing on shared experiences.",
            "Family counseling to rebuild broken trust and supportive dynamics."
        ]
    },
    alcohol: {
        title: "Alcohol Rehabilitation",
        icon: "fa-seedling",
        desc: "Alcohol addiction is a complex challenge that we address through structured lifestyle changes, counseling, medical therapies, and peer support.",
        bullets: [
            "Personalized physical and mental restoration programs.",
            "Social reintegration workshops and communication practice.",
            "Behavioral modifications targeting social drinking urges.",
            "Long-term support networks and relapse prevention plans."
        ]
    },
    substance: {
        title: "Substance Abuse Care",
        icon: "fa-pills",
        desc: "Specialized treatment for drug abuse (narcotics, prescription drugs, synthetic substances) with heavy psychiatric support and safe physical isolation.",
        bullets: [
            "Specialized clinical plans based on substance type.",
            "Advanced cognitive retraining and coping methodologies.",
            "Peer support groups and recovery circles.",
            "Regular toxicology screens for safety and trust verification."
        ]
    },
    yoga: {
        title: "Yoga & Meditation",
        icon: "fa-spa",
        desc: "Re-connecting body, mind, and spirit is key to maintaining sobriety. Our wellness program restores inner peace, controls cravings, and builds physical fitness.",
        bullets: [
            "Daily guided morning Yoga sessions by expert gurus.",
            "Mindfulness meditation practices for emotional regulation.",
            "Pranayama (breathing exercises) to reduce anxiety and stress.",
            "Spiritual lectures and self-improvement discourse."
        ]
    },
    relapse: {
        title: "Relapse Prevention",
        icon: "fa-shield-heart",
        desc: "Sobriety is a lifelong journey. We prepare our patients for the outside world by building resilience and offering robust aftercare support.",
        bullets: [
            "Comprehensive trigger mapping and stress management training.",
            "Weekly aftercare meeting schedules and alumni recovery circles.",
            "24/7 relapse crisis helpline availability for support.",
            "Mentorship program pairing recent recovery graduates with veterans."
        ]
    }
};

window.openServiceDetails = (serviceId) => {
    const service = serviceDetailsDb[serviceId];
    if (!service) return;

    const modal = document.getElementById('service-modal');
    const body = document.getElementById('modal-service-body');
    if (!modal || !body) return;

    let bulletList = '';
    service.bullets.forEach(bullet => {
        bulletList += `<li><i class="fa-solid fa-square-check"></i> <span>${bullet}</span></li>`;
    });

    body.innerHTML = `
        <div class="modal-service-header">
            <div class="modal-service-icon">
                <i class="fa-solid ${service.icon}"></i>
            </div>
            <div>
                <span class="section-subtitle">Treatment Program</span>
                <h2>${service.title}</h2>
            </div>
        </div>
        <div class="modal-service-body">
            <p>${service.desc}</p>
            <h3>Program Highlights</h3>
            <ul class="modal-service-bullets">
                ${bulletList}
            </ul>
            <div style="display: flex; gap: 16px; margin-top: 20px;">
                <a href="contact.html?concern=${serviceId}" class="btn btn-primary" onclick="closeServiceModal()">Inquire Program <i class="fa-solid fa-arrow-right"></i></a>
                <button class="btn btn-secondary" onclick="closeServiceModal()">Back to Services</button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock scrolling
};

window.closeServiceModal = () => {
    const modal = document.getElementById('service-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Unlock scrolling
};

/* --- B. Image Zoom Modal Functions --- */
window.zoomImage = (imgSrc, title) => {
    const modal = document.getElementById('zoom-modal');
    const zoomImg = document.getElementById('zoomed-image');
    const zoomTitle = document.getElementById('zoomed-title');
    if (!modal || !zoomImg || !zoomTitle) return;

    zoomImg.src = imgSrc;
    zoomTitle.innerText = title;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeZoomModal = () => {
    const modal = document.getElementById('zoom-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

/* --- C. Map Simulation Popup --- */
window.showMapDirection = () => {
    const modal = document.getElementById('map-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
};

window.closeMapModal = () => {
    const modal = document.getElementById('map-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = 'auto';
};
