/* ==========================================================================
   PRINCE KUMAR - PORTFOLIO INTERACTIVE SCRIPT
   Cyber Canvas Particles, Neon Cursor, Sound FX Synth, 3D Tilt, Modals & UI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------------------- */
    /* 1. CYBER PRELOADER                                                         */
    /* -------------------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('loader-progress');
    const progressPercent = document.getElementById('loader-percent');

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 400);
        }
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (progressPercent) progressPercent.innerText = `${progress}%`;
    }, 60);


    /* -------------------------------------------------------------------------- */
    /* 2. NEON GLOW CUSTOM CURSOR                                                 */
    /* -------------------------------------------------------------------------- */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        if (cursorOutline) {
            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover state on clickable elements
    const clickables = document.querySelectorAll('a, button, .tilt-card, input, textarea, .filter-btn, .skill-tab');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });


    /* -------------------------------------------------------------------------- */
    /* 3. PARTICLE CANVAS NETWORK                                                 */
    /* -------------------------------------------------------------------------- */
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = [];
        const particleCount = Math.min(Math.floor(width / 15), 70);

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = (Math.random() - 0.5) * 0.8;
                this.radius = Math.random() * 2 + 1;
                this.color = Math.random() > 0.5 ? '#00F5FF' : '#7B61FF';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 8;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function renderParticles() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                // Draw connections
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(0, 245, 255, ${0.15 - dist / 1000})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }

                // Connect to mouse cursor
                const mouseDx = particles[i].x - mouseX;
                const mouseDy = particles[i].y - mouseY;
                const mouseDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
                if (mouseDist < 160) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouseX, mouseY);
                    ctx.strokeStyle = `rgba(20, 241, 149, ${0.25 - mouseDist / 800})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
            requestAnimationFrame(renderParticles);
        }
        renderParticles();
    }


    /* -------------------------------------------------------------------------- */
    /* 4. WEB AUDIO SYNTHESIZER FOR FUTURISTIC UI SOUNDS                          */
    /* -------------------------------------------------------------------------- */
    let audioCtx = null;
    let soundEnabled = true;
    const soundToggle = document.getElementById('sound-toggle');

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    function playBeep(freq = 600, type = 'sine', duration = 0.05) {
        if (!soundEnabled) return;
        try {
            initAudio();
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            // Audio context fallback
        }
    }

    if (soundToggle) {
        soundToggle.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            if (soundEnabled) {
                soundToggle.classList.remove('muted');
                soundToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
                showToast('Audio FX Enabled', 'info');
                playBeep(800, 'sine', 0.1);
            } else {
                soundToggle.classList.add('muted');
                soundToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
                showToast('Audio FX Muted', 'info');
            }
        });
    }

    // Attach audio clicks to buttons
    document.querySelectorAll('.btn, .nav-item, .filter-btn, .skill-tab, .modal-close').forEach(btn => {
        btn.addEventListener('click', () => playBeep(750, 'triangle', 0.06));
    });


    /* -------------------------------------------------------------------------- */
    /* 5. HERO TYPEWRITER EFFECT                                                  */
    /* -------------------------------------------------------------------------- */
    const typingTexts = [
        "Computer Science Engineer",
        "Full Stack Developer",
        "Python Developer",
        "Flask Developer",
        "Frontend Developer",
        "Problem Solver"
    ];

    const typingElement = document.getElementById('typing-text');
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!typingElement) return;

        const currentText = typingTexts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % typingTexts.length;
            typeSpeed = 400; // Pause before typing next word
        }

        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();


    /* -------------------------------------------------------------------------- */
    /* 6. NAVBAR SCROLL & MOBILE MENU                                             */
    /* -------------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        // Active Section Highlight
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navItem = document.querySelector(`.nav-item[href="#${sectionId}"]`);

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
                if (navItem) navItem.classList.add('active');
            }
        });
    });

    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    /* -------------------------------------------------------------------------- */
    /* 7. 3D TILT EFFECT FOR CARDS                                                */
    /* -------------------------------------------------------------------------- */
    const tiltCards = document.querySelectorAll('[data-tilt]');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });


    /* -------------------------------------------------------------------------- */
    /* 8. STATISTICS COUNTER ANIMATION                                            */
    /* -------------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    function animateStats() {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && !animatedStats) {
            animatedStats = true;
            statNumbers.forEach(stat => {
                const target = +stat.getAttribute('data-target');
                let count = 0;
                const speed = Math.ceil(target / 40);

                const updateCount = () => {
                    count += speed;
                    if (count >= target) {
                        stat.innerText = `${target}+`;
                    } else {
                        stat.innerText = count;
                        setTimeout(updateCount, 30);
                    }
                };
                updateCount();
            });
        }
    }
    window.addEventListener('scroll', animateStats);
    animateStats();


    /* -------------------------------------------------------------------------- */
    /* 9. SKILL CATEGORY FILTERING                                                */
    /* -------------------------------------------------------------------------- */
    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.getAttribute('data-category');

            skillCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 200);
                }
            });
        });
    });


    /* -------------------------------------------------------------------------- */
    /* 10. PROJECT FILTERING & DETAILED MODAL                                     */
    /* -------------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 200);
                }
            });
        });
    });

    // Project Details Data
    const projectData = [
        {
            title: "Smart Study Planner",
            category: "Flask Web Application",
            image: "assets/images/studyplanner.png",
            description: "An AI-driven personal study schedule planner that dynamically builds customized study timetables based on student subjects, exam dates, difficulty rankings, and daily available study hours.",
            features: [
                "Intelligent timetable generation algorithm based on user subject weightage",
                "Interactive analytics dashboard showing completed study hours and subject progress",
                "Flask REST backend integrated with local storage and session persistence",
                "Customizable break timers and study goal trackers",
                "Clean dark mode responsive UI built with Vanilla JS, HTML5, and CSS3"
            ],
            technologies: ["Python", "Flask", "HTML5", "CSS3", "JavaScript"],
            github: "https://github.com/Er-Princegit",
            demo: "#"
        },
        {
            title: "Food Delivery Website",
            category: "Frontend Development",
            image: "assets/images/food.png",
            description: "A sleek, responsive food ordering application UI featuring real-time menu item filtering, interactive cart management, price calculations, and mock checkout flow.",
            features: [
                "Vibrant dark mode aesthetics with glowing neon accents & high quality dish cards",
                "Dynamic category search and filter (Sushi, Burgers, Pasta, Desserts, Vegan)",
                "Interactive shopping cart drawer with real-time price subtotal calculations",
                "Mobile-first responsive layout with smooth CSS animations"
            ],
            technologies: ["HTML5", "CSS3", "JavaScript"],
            github: "https://github.com/Er-Princegit",
            demo: "#"
        },
        {
            title: "Rock Paper Scissors Game",
            category: "Python Project",
            image: "assets/images/rps.png",
            description: "A fun interactive Rock Paper Scissors game featuring both a Command Line Interface (CLI) mode and an arcade-inspired graphic UI simulation built in Python.",
            features: [
                "Randomized AI bot decision engine",
                "Multi-round score tracking with streak indicators",
                "Clean input validation and exception handling in Python",
                "Arcade neon styling and retro sound effects"
            ],
            technologies: ["Python"],
            github: "https://github.com/Er-Princegit",
            demo: "#"
        }
    ];

    const projectModal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body-content');
    const modalClose = document.getElementById('modal-close');

    document.querySelectorAll('.open-project-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const index = btn.getAttribute('data-project');
            const data = projectData[index];

            if (data && modalBody) {
                modalBody.innerHTML = `
                    <div style="margin-bottom: 20px;">
                        <span class="project-category" style="font-size: 0.9rem;">${data.category}</span>
                        <h2 style="font-size: 1.8rem; margin: 6px 0 16px; color: var(--text-main);">${data.title}</h2>
                        <img src="${data.image}" alt="${data.title}" style="width: 100%; max-height: 320px; object-fit: cover; border-radius: 12px; margin-bottom: 20px; border: 1px solid var(--border-color);">
                        
                        <p style="color: var(--text-muted); font-size: 1rem; line-height: 1.7; margin-bottom: 20px;">${data.description}</p>
                        
                        <h4 style="color: var(--primary-color); margin-bottom: 10px; font-size: 1.1rem;"><i class="fas fa-check-circle"></i> Key Features:</h4>
                        <ul style="list-style-type: none; padding-left: 0; margin-bottom: 24px;">
                            ${data.features.map(f => `<li style="margin-bottom: 8px; color: var(--text-main); font-size: 0.92rem;"><i class="fas fa-angle-right" style="color: var(--accent-color); margin-right: 8px;"></i> ${f}</li>`).join('')}
                        </ul>

                        <h4 style="color: var(--primary-color); margin-bottom: 10px; font-size: 1.1rem;"><i class="fas fa-code"></i> Technologies Used:</h4>
                        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px;">
                            ${data.technologies.map(t => `<span style="background: rgba(0, 245, 255, 0.1); border: 1px solid var(--primary-color); color: var(--primary-color); padding: 4px 12px; border-radius: 4px; font-size: 0.82rem;">${t}</span>`).join('')}
                        </div>

                        <div style="display: flex; gap: 16px;">
                            <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                                <i class="fab fa-github"></i> View GitHub Repository
                            </a>
                            <button class="btn btn-secondary" onclick="document.getElementById('project-modal').classList.remove('active')">Close</button>
                        </div>
                    </div>
                `;
                projectModal.classList.add('active');
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => projectModal.classList.remove('active'));
    }


    /* -------------------------------------------------------------------------- */
    /* 11. RESUME MODAL & PRINT/DOWNLOAD                                          */
    /* -------------------------------------------------------------------------- */
    const resumeModal = document.getElementById('resume-modal');
    const openResumeBtn = document.getElementById('open-resume-btn');
    const resumeModalClose = document.getElementById('resume-modal-close');
    const downloadResumeFile = document.getElementById('download-resume-file');

    if (openResumeBtn) {
        openResumeBtn.addEventListener('click', () => {
            if (resumeModal) resumeModal.classList.add('active');
        });
    }

    if (resumeModalClose) {
        resumeModalClose.addEventListener('click', () => {
            if (resumeModal) resumeModal.classList.remove('active');
        });
    }

    if (downloadResumeFile) {
        downloadResumeFile.addEventListener('click', () => {
            window.print();
        });
    }

    // Close modals on backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(b => {
        b.addEventListener('click', () => {
            projectModal.classList.remove('active');
            resumeModal.classList.remove('active');
        });
    });


    /* -------------------------------------------------------------------------- */
    /* 12. CONTACT FORM & COPY TO CLIPBOARD                                       */
    /* -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span><i class="fas fa-spinner fa-spin"></i> Sending...</span>';
            }

            setTimeout(() => {
                showToast('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span><i class="fas fa-paper-plane"></i> Send Message</span>';
                }
            }, 1200);
        });
    }

    // Copy to clipboard
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
                    playBeep(900, 'sine', 0.1);
                });
            }
        });
    });


    /* -------------------------------------------------------------------------- */
    /* 13. TOAST NOTIFICATION UTILITY                                             */
    /* -------------------------------------------------------------------------- */
    function showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
        toast.innerHTML = `<i class="fas ${icon}" style="color: var(--primary-color);"></i> <span>${message}</span>`;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-30px)';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

});
