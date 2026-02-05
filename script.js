// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Set initial visibility for animated elements
gsap.set('.project-item', { opacity: 1 });
gsap.set('.skill-item', { opacity: 1 });
gsap.set('.section-header', { opacity: 1 });


// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;

    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';

    requestAnimationFrame(animateFollower);
}

animateFollower();

document.querySelectorAll('a, button, .project-visual, .stat-box, .skill-item').forEach(elem => {
    elem.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    elem.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// Progress Bar
window.addEventListener('scroll', () => {
    const scrollProgress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    document.querySelector('.progress-bar').style.transform = `scaleX(${scrollProgress / 100})`;
});

// Live Time Update
function updateTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;

    const timeString = hours + ':' + minutesStr + ' ' + ampm;

    const timeElement = document.getElementById('liveTime');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

updateTime();
setInterval(updateTime, 1000);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
}

mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Animation - Enhanced
const heroTimeline = gsap.timeline({ defaults: { ease: 'power4.out' } });

heroTimeline
    .from('.hero-title .line span', {
        y: 150,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.3,
        rotation: 5,
        transformOrigin: 'left bottom'
    })
    .from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 0.8
    }, '-=0.4')
    .from('.scroll-indicator', {
        opacity: 0,
        y: 30,
        duration: 1
    }, '-=0.6')
    .from('.hero-shape', {
        scale: 0,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'elastic.out(1, 0.5)'
    }, '-=1');

// Section Headers Animation
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        onComplete: () => header.classList.add('active')
    });

    gsap.from(header.querySelector('.section-number'), {
        scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        scale: 0,
        rotation: 360,
        duration: 0.8,
        ease: 'back.out(1.7)'
    });
});

// Project Items Animation
gsap.utils.toArray('.project-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from(item.querySelector('.project-visual'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        scale: 0.8,
        rotation: -10,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'back.out(1.7)'
    });

    gsap.from(item.querySelector('.project-name'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out'
    });

    gsap.from(item.querySelector('.project-desc'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'power2.out'
    });

    gsap.from(item.querySelectorAll('.project-tech span'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.5,
        ease: 'back.out(1.7)'
    });

    gsap.from(item.querySelector('.project-link'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        delay: 0.7,
        ease: 'power2.out'
    });

    gsap.to(item.querySelector('.project-visual'), {
        scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        y: -30
    });
});

// About Section Animation - SIMPLE VERSION (NO STATS ANIMATION)
gsap.from('.about-main', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

// NO GSAP ANIMATION FOR STATS - THEY STAY VISIBLE

// Skills Animation
gsap.utils.toArray('.skill-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from(item.querySelector('.skill-icon-title i'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        scale: 0,
        rotation: -180,
        duration: 0.8,
        delay: 0.2,
        ease: 'back.out(1.7)'
    });

    gsap.from(item.querySelector('.skill-name'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out'
    });

    gsap.from(item.querySelector('.skill-info'), {
        scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'power2.out'
    });

    const progressBar = item.querySelector('.skill-progress-bar');
    if (progressBar) {
        const progress = progressBar.getAttribute('data-progress');

        gsap.to(progressBar, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            width: progress + '%',
            duration: 1.5,
            delay: 0.5,
            ease: 'power3.out'
        });
    }
});

// Skills hover effect - 3D tilt (only on desktop)
if (window.innerWidth > 768) {
    document.querySelectorAll('.skill-item').forEach(skill => {
        skill.addEventListener('mousemove', (e) => {
            const rect = skill.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            gsap.to(skill, {
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1000,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        skill.addEventListener('mouseleave', () => {
            gsap.to(skill, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    });
}

// Contact Animation
gsap.from('.contact-info', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

gsap.from('.contact-heading', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
    ease: 'power2.out'
});

gsap.from('.contact-text', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.3,
    ease: 'power2.out'
});

gsap.from('.contact-method', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    delay: 0.4,
    ease: 'power2.out'
});

gsap.from('.contact-social', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
    },
    x: 100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

gsap.from('.social-heading', {
    scrollTrigger: {
        trigger: '.contact-social',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
    ease: 'power2.out'
});

gsap.utils.toArray('.social-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'back.out(1.7)'
    });
});

// Magnetic effect for social items (only on desktop)
if (window.innerWidth > 768) {
    document.querySelectorAll('.social-item').forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(item, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    });
}

// Footer Animation
gsap.from('footer', {
    scrollTrigger: {
        trigger: 'footer',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animated Background Canvas
function createBackgroundCanvas() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = '0.4';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 255, 136, 0.3)';
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(0, 255, 136, ${0.2 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

createBackgroundCanvas();

// Parallax effect for hero shapes
gsap.utils.toArray('.hero-shape').forEach((shape, index) => {
    gsap.to(shape, {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 150 * (index + 1),
        rotation: 180,
        ease: 'none'
    });
});

// Refresh ScrollTrigger
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Smooth entry animation
gsap.from('body', {
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out'
});

console.log('🚀 Portfolio loaded - All 3 stats boxes visible!'); // ============================================
// STATS ANIMATION - Counter + Glow + Movement
// ============================================

// Counter animation function
function animateStatCounter(element, target) {
    let current = 0;
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16);

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };

    updateCounter();
}

// Animate stats when they come into view
ScrollTrigger.create({
    trigger: '.about-stats',
    start: 'top 80%',
    once: true, // Only animate once
    onEnter: () => {
        // Counter animation
        const stat1 = document.querySelector('.stat-box:nth-child(1) .stat-value');
        const stat2 = document.querySelector('.stat-box:nth-child(2) .stat-value');
        const stat3 = document.querySelector('.stat-box:nth-child(3) .stat-value');

        if (stat1) animateStatCounter(stat1, 15);
        if (stat2) animateStatCounter(stat2, 3);
        if (stat3) animateStatCounter(stat3, 10);

        // Animate each stat box with stagger
        gsap.from('.stat-box', {
            y: 50,
            opacity: 0,
            scale: 0.9,
            duration: 0.8,
            stagger: 0.2,
            ease: 'back.out(1.7)',
            clearProps: 'all' // Clear after animation
        });

        // Add glow pulse animation
        gsap.to('.stat-box', {
            boxShadow: '0 10px 40px rgba(0, 255, 136, 0.3)',
            duration: 1.5,
            stagger: 0.2,
            ease: 'power2.inOut',
            repeat: 1,
            yoyo: true
        });

        // Icon rotation
        gsap.from('.stat-icon', {
            rotation: -180,
            scale: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'elastic.out(1, 0.6)'
        });
    }
});

// Hover effect for stat boxes
document.querySelectorAll('.stat-box').forEach((box, index) => {
    box.addEventListener('mouseenter', () => {
        gsap.to(box, {
            scale: 1.05,
            y: -10,
            boxShadow: '0 20px 60px rgba(0, 255, 136, 0.4)',
            duration: 0.3,
            ease: 'power2.out'
        });

        // Rotate icon on hover
        gsap.to(box.querySelector('.stat-icon'), {
            rotation: 360,
            scale: 1.2,
            duration: 0.5,
            ease: 'power2.out'
        });

        // Glow the value
        gsap.to(box.querySelector('.stat-value'), {
            textShadow: '0 0 20px rgba(0, 255, 136, 0.8)',
            scale: 1.1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    box.addEventListener('mouseleave', () => {
        gsap.to(box, {
            scale: 1,
            y: 0,
            boxShadow: '0 0 0 rgba(0, 255, 136, 0)',
            duration: 0.3,
            ease: 'power2.out'
        });

        gsap.to(box.querySelector('.stat-icon'), {
            rotation: 0,
            scale: 1,
            duration: 0.5,
            ease: 'power2.out'
        });

        gsap.to(box.querySelector('.stat-value'), {
            textShadow: '0 0 0 rgba(0, 255, 136, 0)',
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Floating animation for stat boxes
gsap.to('.stat-box:nth-child(1)', {
    y: -10,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut'
});

gsap.to('.stat-box:nth-child(2)', {
    y: -10,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    delay: 0.3
});

gsap.to('.stat-box:nth-child(3)', {
    y: -10,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    delay: 0.6
}); // ============================================
// PROJECT VIDEO CONTROLS
// ============================================

// Load and control videos
const projectVideos = document.querySelectorAll('.project-video');

projectVideos.forEach(video => {
    // Mark as loaded when video can play
    video.addEventListener('loadeddata', () => {
        video.classList.add('loaded');
        console.log('Video loaded:', video.src);
    });

    // Handle video load errors - show icon fallback
    video.addEventListener('error', () => {
        console.log('Video failed to load:', video.src);
        video.style.display = 'none';
        const icon = video.parentElement.querySelector('.project-icon');
        if (icon) {
            icon.style.opacity = '1';
        }
    });

    // Pause video when not in viewport (performance optimization)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play().catch(e => console.log('Video play failed:', e));
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.3 });

    observer.observe(video);

    // Click to pause/play (optional)
    const projectVisual = video.closest('.project-visual');
    if (projectVisual) {
        projectVisual.addEventListener('click', (e) => {
            // Don't trigger if clicking on project link
            if (!e.target.closest('.project-link')) {
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
            }
        });
    }
});

// Lazy load videos for better performance
document.addEventListener('DOMContentLoaded', () => {
    projectVideos.forEach(video => {
        video.load();
    });
});