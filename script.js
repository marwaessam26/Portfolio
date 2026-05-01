document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Configuration
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update icon based on theme condition
        if (theme === 'light') {
            themeIcon.classList.remove('ph-sun');
            themeIcon.classList.add('ph-moon');
        } else {
            themeIcon.classList.remove('ph-moon');
            themeIcon.classList.add('ph-sun');
        }
    }

    // 2. Mobile Menu Handling
    const menuToggleBtn = document.getElementById('menu-toggle');
    const menuIcon = document.getElementById('menu-icon');
    const mobileNav = document.getElementById('mobile-nav');
    const desktopNav = document.querySelector('.nav');

    // Populate mobile nav with desktop links dynamically
    if (desktopNav && mobileNav) {
        mobileNav.innerHTML = desktopNav.innerHTML;
    }

    function toggleMenu() {
        mobileNav.classList.toggle('open');
        const isMenuOpen = mobileNav.classList.contains('open');
        
        if (isMenuOpen) {
            menuIcon.classList.remove('ph-list');
            menuIcon.classList.add('ph-x');
        } else {
            menuIcon.classList.remove('ph-x');
            menuIcon.classList.add('ph-list');
        }
    }

    menuToggleBtn.addEventListener('click', toggleMenu);

    // Close menu when clicking a mobile nav link
    mobileNav.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            toggleMenu();
        }
    });

    // 3. Scroll Reveal Animation (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Unobserve after animating once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => scrollObserver.observe(el));

    // 4. Active Navigation Linking on Scroll
    const sections = document.querySelectorAll('.section');
    const navItems = document.querySelectorAll('.nav a, .mobile-nav a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Adjust to account for fixed header (around 100px)
            if (scrollPosition >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

    // 5. Dynamic Footer Year
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 6. Translation Logic
    const enToAr = {
        "About": "عني",
        "Skills": "المهارات",
        "Projects": "المشاريع",
        "Experience": "الخبرات",
        "Services": "الخدمات",
        "Contact": "تواصل معي",
        "Hi, I'm": "مرحباً، أنا",
        "Marwa Essam Hassan": "مروة عصام حسن",
        "Software Testing Specialist": "أخصائية اختبار برمجيات",
        "Detail-oriented Software Testing Specialist with hands-on experience in testing web and mobile applications. Passionate about ensuring high-quality software through structured testing methodologies and precise bug tracking.": "أخصائية اختبار برمجيات تهتم بالتفاصيل، ولديها خبرة عملية في اختبار تطبيقات الويب والهواتف. شغوفة بضمان جودة البرمجيات من خلال منهجيات الاختبار الهيكلية والتتبع الدقيق للأخطاء.",
        "Get in Touch": "تواصل معي",
        "View Work": "عرض أعمالي",
        "About Me": "نبذة عني",
        "I am a Software Testing Specialist with practical experience in manual testing, quality assurance processes, and software lifecycle methodologies. I have contributed to testing web and mobile applications, ensuring functionality, performance, and reliability.": "أنا أخصائية اختبار برمجيات لدي خبرة عملية في الاختبار اليدوي، وعمليات ضمان الجودة، ومنهجيات دورة حياة البرمجيات. لقد ساهمت في اختبار تطبيقات الويب والموبايل لضمان الكفاءة والأداء العالي.",
        "With a strong background in Human Resources and recruitment, I bring excellent communication, analytical thinking, and problem-solving skills into technical environments. I focus on delivering high-quality software products by identifying issues early and collaborating effectively with development teams.": "بفضل خلفيتي القوية في الموارد البشرية والتوظيف، أمتلك مهارات ممتازة في التواصل والتفكير التحليلي وحل المشكلات في البيئات التقنية. تركيزي ينصب على تقديم منتجات برمجية عالية الجودة من خلال اكتشاف المشكلات مبكرًا والتعاون الفعال مع فرق التطوير.",
        "Skills & Expertise": "المهارات والخبرات",
        "Testing & QA": "الاختبار وضمان الجودة",
        "Manual Testing": "الاختبار اليدوي",
        "Test Case Design & Execution": "تصميم وتنفيذ حالات الاختبار",
        "Bug Tracking & Reporting": "تتبع الأخطاء والإبلاغ عنها",
        "SDLC & QA Methodologies": "منهجيات تطوير البرمجيات وضمان الجودة",
        "Tools & Software": "الأدوات والبرمجيات",
        "Microsoft Office": "مايكروسوفت أوفيس",
        "Basic Java Knowledge": "معرفة أساسية بجافا",
        "Business & Soft Skills": "المهارات الإدارية والشخصية",
        "Human Resources": "الموارد البشرية",
        "Recruitment": "التوظيف",
        "Communication": "التواصل",
        "Team Collaboration": "التعاون مع الفريق",
        "Selected Projects": "مشاريع مختارة",
        "Web Application Testing Project": "مشروع اختبار تطبيق ويب",
        "Performed end-to-end manual testing for a web application, including test case creation, execution, and bug reporting.": "أجريت اختبارًا يدويًا شاملاً لتطبيق ويب، بما في ذلك إنشاء وتنفيذ حالات الاختبار والإبلاغ عن الأخطاء.",
        "View Details": "عرض التفاصيل",
        "Mobile App QA Testing": "اختبار جودة تطبيق هاتف",
        "Tested mobile application features, identified usability issues, and collaborated with developers to improve performance.": "اختبرت ميزات تطبيق الهاتف، وحددت مشاكل الاستخدام، وعملت مع المطورين لتحسين الأداء.",
        "Recruitment System Support": "دعم نظام التوظيف",
        "Assisted in improving recruitment workflow by organizing candidate data and optimizing screening processes.": "ساعدت في تحسين سير عمل التوظيف عبر تنظيم بيانات المتقدمين وتحسين عمليات الفرز.",
        "2026 – Present": "2026 - الحاضر",
        "Digilians": "ديجليانس",
        "Tested web and mobile applications to ensure quality and performance": "اختبرت تطبيقات الويب والهواتف لضمان كفاءة الأداء.",
        "Designed and executed manual test cases": "صممت ونفذت حالات اختبار يدوية.",
        "Identified and reported bugs using tracking tools": "تم تحديد وتوثيق الأخطاء برمجياً عبر أدوات التتبع.",
        "Collaborated with developers to resolve issues": "التعاون مع أفراد الفريق لحل المشاكل التقنية.",
        "2025": "2025",
        "Recruiter (Part-time)": "موظفة توظيف (دوام جزئي)",
        "PeoplePuzzle": "بيبول بازل",
        "Sourced and screened candidates across multiple platforms": "البحث عن وتصفية المرشحين عبر منصات متعددة.",
        "Conducted initial HR interviews": "إجراء مقابلات الموارد البشرية الأولية.",
        "Coordinated hiring processes with managers": "تنسيق عمليات التوظيف مع المدراء.",
        "2023": "2023",
        "HR Intern": "متدربة موارد بشرية",
        "Dafa": "دفا",
        "Supported daily HR operations": "دعم عمليات الموارد البشرية اليومية.",
        "Assisted in recruitment and onboarding": "المساعدة في التوظيف وتهيئة الموظفين.",
        "Maintained employee records and documentation": "الحفاظ على سجلات ووثائق الموظفين.",
        "Software Testing & QA": "اختبار البرمجيات وضمان الجودة",
        "Manual Testing & Bug Reporting": "الاختبار اليدوي والإبلاغ عن الأخطاء",
        "Test Case Design": "تصميم حالات الاختبار",
        "Recruitment & HR Support": "دعم الموارد البشرية والتوظيف",
        "Career Objective": "الهدف المهني",
        "\"To grow as a Software Testing Specialist by contributing to high-quality software products, enhancing user experience, and continuously developing my technical and analytical skills within dynamic and innovative teams.\"": "\"التطور كأخصائية اختبار برمجيات من خلال المساهمة في منتجات برمجية عالية الجودة، تعزيز تجربة المستخدم، وتطوير مهاراتي التقنية والتحليلية باستمرار ضمن فرق عمل ديناميكية ومبتكرة.\"",
        "Let's work together": "لنعمل سوياً",
        "Interested in collaborating or have a question? Feel free to reach out.": "مهتم بالتعاون أو لديك استفسار؟ لا تتردد في التواصل.",
        "Name": "الاسم",
        "Email": "البريد الإلكتروني",
        "Message": "الرسالة",
        "Send Message": "إرسال الرسالة",
        "Marwa Essam Hassan. All rights reserved.": "مروة عصام حسن. جميع الحقوق محفوظة.",
        "John Doe": "أحمد محمد",
        "john@example.com": "ahmed@example.com",
        "How can I help you?": "كيف يمكنني مساعدتك؟"
    };

    const arToEn = {};
    for (const [en, ar] of Object.entries(enToAr)) {
        arToEn[ar] = en;
    }

    const langToggleBtn = document.getElementById('lang-toggle');
    let currentLang = 'en';

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            const dict = currentLang === 'ar' ? enToAr : arToEn;

            langToggleBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';
            // Also flip the text direction seamlessly
            document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = currentLang;

            const walkDOM = (node) => {
                if (node.nodeType === Node.TEXT_NODE) {
                    let text = node.nodeValue.trim();
                    // Some HTML layout engines split text oddly, but accurate matching solves 99% of text
                    if (text && dict[text]) {
                        node.nodeValue = node.nodeValue.replace(text, dict[text]);
                    }
                } else {
                    for (let child of node.childNodes) {
                        if (node.tagName !== "SCRIPT" && node.tagName !== "STYLE") {
                            walkDOM(child);
                        }
                    }
                }
            };
            walkDOM(document.body);

            // Translate input placeholders safely
            document.querySelectorAll('input, textarea').forEach(input => {
                const placeholder = input.getAttribute('placeholder');
                if (placeholder && dict[placeholder]) {
                    input.setAttribute('placeholder', dict[placeholder]);
                }
            });
        });
    }
});
