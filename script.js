document.addEventListener("DOMContentLoaded", function () {

    // =============================================
    // PAGE NAVIGATION SYSTEM
    // =============================================
    const pages = ['home', 'skills', 'projects', 'journey', 'achievements', 'contact'];
    let currentPage = 'home';

    function getPageElement(pageId) {
        if (pageId === 'contact') return document.querySelector('footer#contact');
        return document.getElementById(pageId);
    }

    function navigateTo(pageId, addHistory = true) {
        if (!pages.includes(pageId) || pageId === currentPage) return;

        // Hide current page
        const oldPage = getPageElement(currentPage);
        if (oldPage) oldPage.classList.remove('active-page');

        // Show new page
        const newPage = getPageElement(pageId);
        if (newPage) {
            newPage.classList.add('active-page');
            // Scroll new page to top
            newPage.scrollTop = 0;
            window.scrollTo(0, 0);
        }

        currentPage = pageId;

        // Update nav link active states
        document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-page') === pageId);
        });

        // Update page indicator dots
        document.querySelectorAll('.page-indicator-dot').forEach(dot => {
            dot.classList.toggle('active', dot.getAttribute('data-target') === pageId);
        });

        // Update URL hash (without triggering scroll)
        if (addHistory) {
            history.pushState({ page: pageId }, '', '#' + pageId);
        }

        // For journey page: trigger timeline animations
        if (pageId === 'journey') {
            setTimeout(() => {
                document.querySelectorAll('.timeline-item').forEach(item => {
                    item.classList.add('visible');
                });
            }, 300);
        }

        // For skills page: recreate connections after layout
        if (pageId === 'skills') {
            setTimeout(createConnections, 100);
        }

        // For projects/achievements: trigger cards
        if (pageId === 'projects' || pageId === 'achievements') {
            setTimeout(() => {
                document.querySelectorAll('.project-card, .achievement-card').forEach(el => {
                    el.classList.add('visible');
                });
            }, 200);
        }

        // Close mobile menu if open
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        if (hamburger && navLinks) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    }

    // Intercept all [data-page] links
    document.addEventListener('click', function (e) {
        const link = e.target.closest('[data-page]');
        if (link) {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            navigateTo(pageId);
        }
    });

    // Logo click → home
    document.querySelector('.logo')?.addEventListener('click', () => navigateTo('home'));

    // Page indicator dots
    document.querySelectorAll('.page-indicator-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            navigateTo(dot.getAttribute('data-target'));
        });
    });

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
        const pageId = (e.state && e.state.page) || location.hash.replace('#', '') || 'home';
        if (pages.includes(pageId)) {
            navigateTo(pageId, false);
        }
    });

    // Handle initial load from URL hash
    const initHash = location.hash.replace('#', '');
    if (initHash && pages.includes(initHash) && initHash !== 'home') {
        // Slight delay so CSS kicks in first
        setTimeout(() => navigateTo(initHash, false), 50);
    }

    // =============================================
    // LOADING SCREEN
    // =============================================
    window.addEventListener('load', () => {
        const loader = document.querySelector('.loading-screen');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => { loader.style.display = 'none'; }, 1000);
        }
    });

    // =============================================
    // STICKY HEADER (just visual, page based)
    // =============================================
    window.addEventListener('scroll', function () {
        const header = document.querySelector('header');
        if (header) header.classList.toggle('sticky', window.scrollY > 50);
    });

    // =============================================
    // MOBILE MENU TOGGLE
    // =============================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // =============================================
    // TYPING EFFECT FOR HERO SUBTITLE
    // =============================================
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");
    if (typedTextSpan && cursorSpan) {
        const textArray = [
            "Computer Science Engineer",
            "AI & Machine Learning Developer",
            "Web/App Developer",
            "Aspiring AI Generalist"
        ];
        const typingDelay = 100;
        const erasingDelay = 50;
        const newTextDelay = 2000;
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                cursorSpan.classList.remove("typing");
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                cursorSpan.classList.remove("typing");
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, typingDelay + 1100);
            }
        }
        setTimeout(type, 1200);
    }

    // =============================================
    // INTERACTIVE 3D CARD TILT EFFECT
    // =============================================
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll(".project-card, .achievement-card");
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            // Only apply if mouse is over the card
            if (
                e.clientX >= rect.left && e.clientX <= rect.right &&
                e.clientY >= rect.top && e.clientY <= rect.bottom
            ) {
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                const rotateX = y / 45;
                const rotateY = -x / 45;
                card.style.transform = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });
    });

    document.addEventListener('mouseleave', () => {
        document.querySelectorAll(".project-card, .achievement-card").forEach(card => {
            card.style.transform = "perspective(1500px) rotateX(0) rotateY(0)";
        });
    }, true);

    // Reset on card mouse leave
    document.querySelectorAll(".project-card, .achievement-card").forEach(card => {
        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1500px) rotateX(0) rotateY(0)";
        });
    });

    // =============================================
    // SKILL CONSTELLATION INTERACTION
    // =============================================
    const skillsData = {
        "Python": "Extensive experience with Python for machine learning models, backend development with Flask/FastAPI, and data analysis using Pandas and Scikit-learn.",
        "C++": "Strong understanding of C++ for competitive programming, system-level development, and algorithm implementation.",
        "Swift": "iOS app development using Swift and Apple's frameworks. Experience building native iOS applications.",
        "JavaScript": "Frontend development with vanilla JS and React.js for dynamic web applications. Experience with DOM manipulation and modern ES6+ features.",
        "React": "Building responsive user interfaces with React.js, including state management and component-based architecture.",
        "SQL": "Database design and querying with MySQL and other relational databases. Experience with schema design and optimization.",
        "Gemini API": "Integrated Google's Gemini API for AI-powered features in projects, including the AI-Powered README Generator.",
        "FastAPI": "Developed backend services and RESTful APIs using Python's FastAPI framework with proper documentation.",
        "Docker": "Containerized applications for deployment and development environments. Experience with Docker Compose.",
        "GCP": "Google Cloud Platform services including deployment, cloud functions, and other cloud computing services.",
        "Git": "Version control and collaboration using Git and GitHub. Experience with team workflows and CI/CD pipelines.",
        "NLP": "Natural Language Processing techniques for text classification and analysis, including spam detection models.",
        "ML": "Machine Learning model development with Scikit-learn, including classification models and feature engineering.",
        "Competitive Programming": "Actively solving algorithmic challenges on platforms like CodeChef, demonstrating strong problem-solving abilities and a deep understanding of DSA.",
        "Prompt Engineering": "Skilled in designing and refining effective prompts for large language models like Google Gemini, ChatGPT to achieve specific, nuanced, and high-quality outputs.",
        "Jira": "Agile project management and issue tracking using Jira. Experience in managing sprint workflows and tracking project progress.",
        "SwiftUI": "Developing modern, responsive, and intuitive iOS applications using SwiftUI framework.",
        "HTML/CSS": "Proficient in semantic HTML5, modern CSS3 (Flexbox, Grid, animations, responsive design), and Tailwind CSS utility-first styling. Used across every web project to craft pixel-perfect, responsive layouts.",
        "Figma": "Designing high-fidelity UI prototypes and component systems in Figma. Used for wireframing, design handoffs, and rapid iteration before development.",
        "Supabase": "Backend-as-a-service for iOS and web projects — Supabase provides real-time PostgreSQL databases, authentication, and storage used in Handle and Guide apps.",
        "Bootstrap": "Rapid frontend development using Bootstrap's responsive grid and component library. Used in freelance client projects for fast, cross-browser-compatible layouts.",
        "Java": "Core Java programming for object-oriented design, data structures, and algorithms. Foundation language studied in B.Tech curriculum.",
        "FFmpeg": "Open-source multimedia framework for handling video, audio, and other multimedia files and streams.",
        "REST APIs": "Designing, architecting, and consuming high-performance RESTful APIs. Proficient in HTTP methods, status codes, schema validation, authentication, and interactive OpenAPI/Swagger documentation.",
        "Web Scraping": "Extracting structured web data through browser-less scraping, internal API reverse-engineering, session cookie handling, CSRF token management, and high-performance asynchronous HTTP requests (HTTPX/HTTP/2).",
        "TypeScript": "Building strictly typed React and Next.js web applications across full-stack platforms including HBook, WealthCitra, and Jerry, using Zod schema validation and shared client/API contracts.",
        "Next.js": "Developing full-stack production apps with Next.js App Router, Server Components, Route Handlers, SSR, and scheduled API workflows in HBook, Jerry, and JanMat.",
        "Tailwind CSS": "Crafting responsive, accessible interfaces rapidly using Tailwind CSS (v3 & v4) and modern component primitives across HBook, WealthCitra, and VDescribe.",
        "PWA & Web Push": "Engineering installable Progressive Web Apps with custom Service Workers (next-pwa), offline fallbacks, device contact import, and VAPID Web Push notifications in HBook.",
        "Vercel": "Deploying production web platforms and serverless APIs on Vercel with environment secret management, preview deployments, and scheduled Cron jobs for clinic notifications.",
        "Pandas & Data Visualization": "Building quantitative analytics pipelines with Pandas, NumPy, CAS PDF parsing, and Monte Carlo goal simulations alongside interactive Recharts and Chart.js visualizations in WealthCitra and Zorvyn."
    };

    const skillStars = document.querySelectorAll('.skill-star');
    const skillInfoDisplay = document.querySelector('.skill-info-display');
    const skillInfoName = document.querySelector('.skill-info-name');
    const skillInfoDesc = document.querySelector('.skill-info-desc');

    function showSkillInfo(skillName, scrollToCard = false) {
        if (!skillsData[skillName] || !skillInfoDisplay) return;
        skillInfoName.textContent = skillName;
        skillInfoDesc.textContent = skillsData[skillName];
        skillInfoDisplay.classList.add('active');
        skillStars.forEach(s => {
            s.classList.remove('active');
            if (s.getAttribute('data-skill') === skillName) s.classList.add('active');
        });

        if (scrollToCard) {
            // Small delay to let the 'active' class paint first, then smoothly scroll
            setTimeout(() => {
                skillInfoDisplay.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Flash a brief highlight glow so the user notices it
                skillInfoDisplay.classList.add('skill-card-ping');
                setTimeout(() => skillInfoDisplay.classList.remove('skill-card-ping'), 900);
            }, 80);
        }
    }

    skillStars.forEach(star => {
        const activateStar = () => {
            const skill = star.getAttribute('data-skill');
            showSkillInfo(skill, true); // scroll=true when user clicks
            document.querySelector('.constellation-container')?.classList.add('interacted');
        };
        star.addEventListener('click', activateStar);
        star.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateStar();
            }
        });
    });

    // =============================================
    // CONSTELLATION CONNECTIONS
    // =============================================
    function createConnections() {
        const constellation = document.querySelector('.constellation');
        if (!constellation) return;

        const stars = Array.from(document.querySelectorAll('.skill-star'));
        document.querySelectorAll('.connection').forEach(el => el.remove());

        const connections = [
            [0, 4], [0, 7], [0, 10],
            [1, 10], [1, 3],
            [2, 3], [2, 12],
            [3, 4],
            [4, 6], [4, 8],
            [5, 10],
            [6, 11], [6, 7],
            [8, 9],
            [11, 12],
            [13, 0], [13, 5], [13, 8],
            [14, 2], [14, 6], [14, 9],
            [15, 9], [15, 2],
            [16, 14], [16, 6],
            // New skill connections
            [17, 4],  // HTML/CSS ↔ React
            [17, 3],  // HTML/CSS ↔ JavaScript
            [18, 16], // Figma ↔ SwiftUI
            [18, 4],  // Figma ↔ React
            [19, 2],  // Supabase ↔ Swift
            [19, 16], // Supabase ↔ SwiftUI
            [20, 17], // Bootstrap ↔ HTML/CSS
            [20, 3],  // Bootstrap ↔ JavaScript
            [21, 1],  // Java ↔ C++
            [21, 13],  // Java ↔ Competitive Programming
            [22, 0],  // FFmpeg ↔ Python
            [22, 7],  // FFmpeg ↔ FastAPI
            [23, 7],  // REST APIs ↔ FastAPI
            [23, 0],  // REST APIs ↔ Python
            [23, 5],  // REST APIs ↔ SQL
            [23, 19], // REST APIs ↔ Supabase
            [24, 0],  // Web Scraping ↔ Python
            [24, 7],  // Web Scraping ↔ FastAPI
            [24, 23], // Web Scraping ↔ REST APIs
            // HBook & WealthCitra skill connections
            [25, 3],  // TypeScript ↔ JavaScript
            [25, 4],  // TypeScript ↔ React
            [25, 26], // TypeScript ↔ Next.js
            [25, 23], // TypeScript ↔ REST APIs
            [26, 4],  // Next.js ↔ React
            [26, 19], // Next.js ↔ Supabase
            [26, 28], // Next.js ↔ PWA & Web Push
            [26, 29], // Next.js ↔ Vercel
            [27, 17], // Tailwind CSS ↔ HTML/CSS
            [27, 4],  // Tailwind CSS ↔ React
            [27, 26], // Tailwind CSS ↔ Next.js
            [28, 3],  // PWA & Web Push ↔ JavaScript
            [28, 26], // PWA & Web Push ↔ Next.js
            [28, 29], // PWA & Web Push ↔ Vercel
            [29, 10], // Vercel ↔ Git
            [29, 26], // Vercel ↔ Next.js
            [29, 19], // Vercel ↔ Supabase
            [30, 0],  // Pandas & Data Visualization ↔ Python
            [30, 7],  // Pandas & Data Visualization ↔ FastAPI
            [30, 12], // Pandas & Data Visualization ↔ ML
            [30, 4]   // Pandas & Data Visualization ↔ React
        ];

        const constellationRect = constellation.getBoundingClientRect();

        connections.forEach(pair => {
            const startStar = stars[pair[0]];
            const endStar = stars[pair[1]];
            if (startStar && endStar) {
                const startRect = startStar.getBoundingClientRect();
                const endRect = endStar.getBoundingClientRect();
                const x1 = startRect.left - constellationRect.left + startRect.width / 2;
                const y1 = startRect.top - constellationRect.top + startRect.height / 2;
                const x2 = endRect.left - constellationRect.left + endRect.width / 2;
                const y2 = endRect.top - constellationRect.top + endRect.height / 2;
                const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
                const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
                const line = document.createElement('div');
                line.className = 'connection';
                line.style.width = `${length}px`;
                line.style.left = `${x1}px`;
                line.style.top = `${y1}px`;
                line.style.transform = `rotate(${angle}deg)`;
                line.style.transformOrigin = '0 0';
                constellation.appendChild(line);
            }
        });
    }

    window.addEventListener('load', createConnections);
    window.addEventListener('resize', createConnections);

    window.addEventListener('load', () => {
        setTimeout(() => {
            const pythonStar = document.querySelector('.skill-star[data-skill="Python"]');
            if (pythonStar) {
                showSkillInfo('Python');
                pythonStar.classList.add('featured-skill');
                setTimeout(() => pythonStar.classList.remove('featured-skill'), 1500);
            }
        }, 500);
    });

    // =============================================
    // CONTACT — COPY EMAIL TO CLIPBOARD
    // =============================================
    const contactLink = document.querySelector('.animated-contact-link');
    if (contactLink) {
        const contactText = contactLink.querySelector('.contact-text');
        const originalText = contactText.textContent;
        contactLink.addEventListener('click', function (event) {
            event.preventDefault();
            const email = this.href.replace('mailto:', '');
            navigator.clipboard.writeText(email).then(() => {
                contactText.textContent = 'Email Copied!';
                contactLink.classList.add('copied');
                setTimeout(() => {
                    contactText.textContent = originalText;
                    contactLink.classList.remove('copied');
                }, 2000);
            }).catch(err => { console.error('Failed to copy email: ', err); });
        });
    }

    // =============================================
    // CURSOR COMET TRAIL EFFECT
    // =============================================
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (document.body) {
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100vw';
        canvas.style.height = '100vh';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '-1';
        document.body.appendChild(canvas);
    }

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const particles = [];
    const colors = ['#a78bfa', '#5b8dee', '#c1c9ff', '#fff'];
    let lastMouseX = 0, lastMouseY = 0, mouseMoved = false;

    document.addEventListener('mousemove', (e) => {
        if (!mouseMoved) { lastMouseX = e.clientX; lastMouseY = e.clientY; mouseMoved = true; }
        const dx = e.clientX - lastMouseX;
        const dy = e.clientY - lastMouseY;
        const speed = Math.sqrt(dx * dx + dy * dy);
        const numParticles = Math.min(Math.floor(speed / 3), 5);
        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: e.clientX, y: e.clientY,
                size: Math.random() * 2.5 + 0.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedX: -dx * 0.1 * (Math.random() * 0.5 + 0.5),
                speedY: -dy * 0.1 * (Math.random() * 0.5 + 0.5),
                life: Math.random() * 30 + 30
            });
        }
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life / 60;
            ctx.fill();
            ctx.globalAlpha = 1.0;
            p.x += p.speedX;
            p.y += p.speedY;
            p.speedX *= 0.97;
            p.speedY *= 0.97;
            p.life--;
            if (p.size > 0.1) p.size -= 0.04;
            if (p.life <= 0 || p.size <= 0.1) { particles.splice(i, 1); i--; }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

});