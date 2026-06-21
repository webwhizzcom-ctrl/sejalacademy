/**
 * Sejal's International Academy - Official Web Application Javascript Logic
 */

// DOM Elements
const mainHeader = document.getElementById('header');
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const mainContent = document.getElementById('main-content');
const mainFooter = document.querySelector('.main-footer');
const adminPortalSection = document.getElementById('admin-portal');
const adminLink = document.getElementById('admin-link');
const closeAdminBtn = document.getElementById('close-admin-btn');
const baSlider = document.getElementById('ba-slider-container');
const afterImageOverlay = document.getElementById('after-image-overlay');
const sliderHandleBar = document.getElementById('slider-handle-bar');
const courseTabs = document.getElementById('course-tabs-nav');
const courseCards = document.querySelectorAll('.course-card');
const galleryTabs = document.getElementById('gallery-filter-tabs');
const galleryItems = document.querySelectorAll('.gallery-item');
const courseDetailsModal = document.getElementById('course-details-modal');
const modalClose = document.getElementById('modal-close');
const modalBodyContent = document.getElementById('modal-body-content');
const chatTrigger = document.getElementById('chat-trigger');
const chatWindow = document.getElementById('chat-window');
const chatClose = document.getElementById('chat-close');
const chatSendBtn = document.getElementById('chat-send-btn');
const chatInputField = document.getElementById('chat-input-field');
const chatMessages = document.getElementById('chat-messages');
const enquiryForm = document.getElementById('enquiry-form-element');
const adminLoginBox = document.getElementById('admin-login-box');
const adminDashboardBox = document.getElementById('admin-dashboard-box');
const adminLoginSubmitBtn = document.getElementById('admin-login-submit-btn');
const adminPassField = document.getElementById('admin-pass');
const loginErrorMsg = document.getElementById('login-error-msg');
const leadsTableBody = document.getElementById('leads-table-body');
const metricsTotal = document.getElementById('metrics-total');
const metricsPopular = document.getElementById('metrics-popular');
const metricsToday = document.getElementById('metrics-today');
const addTestimonialBtn = document.getElementById('admin-add-testimonial');
const adminNewName = document.getElementById('admin-new-name');
const adminNewCourse = document.getElementById('admin-new-course');
const adminNewText = document.getElementById('admin-new-text');
const testimonialDots = document.getElementById('testimonial-dots');
const testimonialsTrack = document.getElementById('testimonials-track');
const newsletterInput = document.getElementById('newsletter-input');
const newsletterBtn = document.getElementById('newsletter-btn');
const newsletterSuccessMsg = document.getElementById('newsletter-success-msg');

// Initial States
let activeTestimonialIndex = 0;
let testimonialTimer = null;
let isAdminAuthenticated = false;

// 1. Course Details Database
const coursesDatabase = {
    'prof-makeup': {
        title: 'Professional Makeup Artistry',
        category: 'Makeup Artistry',
        duration: '3 Months',
        level: 'Beginner to Pro',
        cert: 'ISO 9001:2015 Approved Diploma',
        desc: 'This is the signature master course at Sejal’s International Academy. Designed for absolute beginners, this program covers the basic anatomy of skin, color correction, advanced contouring/highlighting, high-definition (HD) makeup for editorial photography, and television requirements.',
        syllabus: [
            'Dermatology basics & skin type identification',
            'Symmetry correction & facial morphology',
            'Flawless base blending (liquid, cream, powder)',
            'Advanced eye makeup (Smokey, Cut-crease, Halo)',
            'HD photography & studio lighting dynamics',
            'Business card creation & social media marketing'
        ],
        career: 'Freelance Bridal Makeup Artist, Brand Ambassador, Fashion Runway Makeup Designer, Beauty Blogger.'
    },
    'bridal-makeup': {
        title: 'Bridal Makeup Masterclass',
        category: 'Makeup Artistry',
        duration: '6 Weeks',
        level: 'Intermediate',
        cert: 'Luxury Bridal Stylist Certificate',
        desc: 'Specialize in the highly lucrative wedding industry. This advanced module teaches traditional, modern, regional Indian, and western bridal styling. You will learn the art of long-lasting makeup, sweat-proofing base creams, HD airbrush application, and dupatta/saree draping.',
        syllabus: [
            'Traditional North Indian & South Indian bridal styling',
            'Airbrush makeup machine operation & chemistry',
            'Sweat-proof base blending for hot climates',
            'Glitter pigments & shimmer application details',
            'Saree draping, dupatta pinning, and jewelry placing',
            'Bridal consultation models & package pricing structures'
        ],
        career: 'Exclusive Bridal Stylist, Luxury Salon Partner, Wedding Consultant.'
    },
    'fashion-makeup': {
        title: 'Editorial & Fashion Makeup',
        category: 'Makeup Artistry',
        duration: '4 Weeks',
        level: 'Advanced',
        cert: 'Creative Artistry Diploma',
        desc: 'Step into the glamorous world of fashion runways, print publications, and commercial filming. This program trains you to conceptualize high-concept avant-garde looks, analyze creative directors’ briefs, design abstract face paints, and collaborate on real editorial sets.',
        syllabus: [
            'Avant-garde design concepts & face chart drawings',
            'Runway makeup styling & speed trials',
            'Monochrome makeup and color blocking techniques',
            'Period makeup recreations (Retro, vintage, gothic styles)',
            'Creative prosthesis & facial element styling',
            'Creating high-resolution portfolio photographs'
        ],
        career: 'Runway Team Designer, Fashion Magazine Stylist, Film & Television Artist.'
    },
    'hair-styling': {
        title: 'Professional Hair Styling',
        category: 'Hair Styling & Science',
        duration: '2 Months',
        level: 'Beginner to Pro',
        cert: 'Academy Certified Hair Designer',
        desc: 'Hair completes the beauty profile. This comprehensive styling course teaches proper handling of hot styling tools, hair dryers, curling wands, and flat irons. You will learn how to create volume, braids, buns, editorial updos, and work with synthetic hair extensions.',
        syllabus: [
            'Tool safety, heat regulation, and styling products',
            'Blow-dry techniques (Straight, Out-curls, Volume bounce)',
            'Classic & modern braiding structures',
            'Bridal buns, messy buns, and red carpet updos',
            'Integrating hair extensions and hair accessories',
            'Creating styling sheets for models'
        ],
        career: 'Session Hairstylist, Salon Stylist, Bridal Hairstyle Specialist.'
    },
    'hair-cut-color': {
        title: 'Advanced Cut, Color & Chemistry',
        category: 'Hair Styling & Science',
        duration: '3 Months',
        level: 'Intermediate',
        cert: 'Diploma in Chemical Styling & Trichology',
        desc: 'Delve into the science of hair anatomy, geometric cutting angles, and chemical processes. This intensive course covers color theory, balayage, ombre, highlights, keratin formulas, hair botox, and standard structural hair treatments.',
        syllabus: [
            'Trichology (Hair structure, scalp diseases, treatments)',
            'Geometric hair cutting (Graduation, layers, blunt cuts)',
            'Bleach chemistry & pigment lifting mechanics',
            'Balayage, ombre, and global coloring formulas',
            'Keratin, Cysteine, and Hair Botox treatment protocols',
            'Client consults & hair damage repair strategies'
        ],
        career: 'Senior Salon Hairdresser, Salon Chemical Expert, Trichologist Consultant.'
    },
    'skincare': {
        title: 'Professional Skin & Aesthetics',
        category: 'Skin Care & Aesthetics',
        duration: '2.5 Months',
        level: 'Beginner to Pro',
        cert: 'Clinical Aesthetics Practitioner Certificate',
        desc: 'Understand skin biology and provide premium facial treatments. Learn about facial structures, dermis layers, manual skin extraction techniques, chemical peels, and electrotherapy machinery (Galvanic, High-Frequency, Ultrasonic scrubbing) under strict sanitary guidelines.',
        syllabus: [
            'Histology of skin & cellular regeneration analysis',
            'Deep cleansing protocols & manual extraction safety',
            'Glow peels, fruit enzymes, and mask mixing',
            'Galvanic, High-Frequency, and Ultrasonic treatment machines',
            'Aroma therapy facial massages & lymphatic drainage',
            'Sanitation, hygiene, and clinical workspace standards'
        ],
        career: 'Aesthetician, Salon Skincare Specialist, Spa Manager, Clinic Consultant.'
    },
    'nail-art': {
        title: 'Premium Nail Art & Extensions',
        category: 'Skin Care & Aesthetics',
        duration: '4 Weeks',
        level: 'Beginner to Pro',
        cert: 'Master Nail Stylist Credential',
        desc: 'Nail styling is a high-growth salon specialty. Learn to construct professional artificial nail plates using acrylic gel sculpting, tips overlays, UV gel systems, and custom 3D art patterns with chrome mirrors, foils, and embellishments.',
        syllabus: [
            'Natural nail health & anatomy, manicure procedures',
            'Tips overlays, forms, and acrylic sculpted plates',
            'UV Gel system extensions, overlays, and refills',
            'Chrome pigments, cat-eye effects, decals, and foils',
            '3D acrylic sculpting & designer stone placing',
            'Safe filing, buffing, and removal techniques'
        ],
        career: 'Nail Studio Owner, Creative Nail Artist, Salon Nail Tech.'
    },
    'salon-mgmt': {
        title: 'Salon Management & Branding',
        category: 'Business & Management',
        duration: '6 Weeks',
        level: 'Beginner to Pro',
        cert: 'Salon Management & Leadership Diploma',
        desc: 'Turn your craft into a thriving commercial business. This curriculum teaches salon floor operations, recruitment, marketing strategies, client relationship management (CRM) software, financial spreadsheets, licensing requirements, and branding design.',
        syllabus: [
            'Business registration, taxations, and local health compliance',
            'Location selection, interior architecture, and workflow designs',
            'Staff recruitment strategies, commissions, and motivation models',
            'Pricing sheets, service combinations, and inventory logistics',
            'Salon booking software, CRM, and digital marketing programs',
            'Customer service standards & complaint management'
        ],
        career: 'Salon Chain Manager, Spa Director, Beauty Business Consultant, Entrepreneur.'
    }
};

// 2. Pre-Populated Mock Enquiries Database (Stored in LocalStorage)
const mockLeads = [
    { name: "Priya Sharma", phone: "9876543212", email: "priya@gmail.com", course: "Bridal Makeup Masterclass", date: "2026-06-21 09:30" },
    { name: "Aarav Patil", phone: "9823456789", email: "aarav.patil@outlook.com", course: "Advanced Cut, Color & Chemistry", date: "2026-06-21 08:15" },
    { name: "Kirti Deshpande", phone: "9012345678", email: "kirti.d@gmail.com", course: "Professional Skin & Aesthetics", date: "2026-06-20 17:45" },
    { name: "Meera Nair", phone: "9567891234", email: "meera.n@gmail.com", course: "Professional Makeup Artistry", date: "2026-06-20 11:20" }
];

// Initialize Local Storage
if (!localStorage.getItem('enquiries')) {
    localStorage.setItem('enquiries', JSON.stringify(mockLeads));
}

// Custom Testimonials Database (supporting extensions)
const mockReviews = [
    {
        text: "Choosing Sejal's Academy was the turning point of my life. The teachers pay attention to the smallest details, especially Vikram sir who helped me master hair chemistry. I now run my own bridal salon in Pune!",
        name: "Ananya Deshmukh",
        course: "Professional Makeup & Styling Alumni"
    },
    {
        text: "The focus on hands-on practical training is what separates this academy from others. We practiced on live models, which removed my fear. The certification value is huge; I got hired by Lakme Salon right after graduating!",
        name: "Sneha Rao",
        course: "Advanced Skin & Nail Art Graduate"
    },
    {
        text: "As a complete beginner, I was worried. But the trainers start from the basic anatomy of skin and hair styling tools. It was extremely comprehensive. The photoshoot portfolio was an amazing value-add!",
        name: "Rohan Mehta",
        course: "Professional Hair Cut & Color Graduate"
    }
];

if (!localStorage.getItem('testimonials')) {
    localStorage.setItem('testimonials', JSON.stringify(mockReviews));
}

// Initialize Application Page Controls
document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileNavigation();
    initCourseTabs();
    initGalleryFilter();
    initBeforeAfterSlider();
    initModalEvents();
    initChatWidget();
    initTestimonialsSlider();
    initEnquiryForm();
    initAdminPortal();
    initNewsletterForm();
});

// Scroll Listener for Luxury Header Effects
function initHeaderScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });
}

// Mobile Hamburger Menu Navigation Drawer
function initMobileNavigation() {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('open');
            
            // Set Active Menu Class
            navLinks.forEach(n => n.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// SPA Routing: Switch Dashboard/Normal View
function initAdminPortal() {
    adminLink.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Hide Main Sections and Footer
        mainContent.classList.add('display-none');
        mainFooter.classList.add('display-none');
        
        // Show Admin
        adminPortalSection.classList.remove('display-none');
        window.scrollTo(0, 0);

        if (isAdminAuthenticated) {
            showDashboard();
        } else {
            showLogin();
        }
    });

    closeAdminBtn.addEventListener('click', () => {
        // Restore Page
        adminPortalSection.classList.add('display-none');
        mainContent.classList.remove('display-none');
        mainFooter.classList.remove('display-none');
        
        // Return Active Tab to Home
        navLinks.forEach(n => n.classList.remove('active'));
        document.querySelector('a[href="#home"]').classList.add('active');
        window.scrollTo(0, 0);
    });

    adminLoginSubmitBtn.addEventListener('click', () => {
        const password = adminPassField.value.trim();
        if (password === '0001') {
            isAdminAuthenticated = true;
            loginErrorMsg.classList.add('display-none');
            showDashboard();
        } else {
            loginErrorMsg.classList.remove('display-none');
        }
    });

    // Support Testimonial Creation via Admin controls
    addTestimonialBtn.addEventListener('click', () => {
        const name = adminNewName.value.trim();
        const course = adminNewCourse.value.trim();
        const text = adminNewText.value.trim();

        if (name && course && text) {
            const list = JSON.parse(localStorage.getItem('testimonials'));
            list.push({ name, course, text });
            localStorage.setItem('testimonials', JSON.stringify(list));
            
            // Clear inputs
            adminNewName.value = '';
            adminNewCourse.value = '';
            adminNewText.value = '';
            
            alert('Review added successfully! Refreshing testimonials section.');
            
            // Reload testimonials display on site
            initTestimonialsSlider();
        } else {
            alert('Please fill out all fields to add a testimonial.');
        }
    });
}

function showLogin() {
    adminLoginBox.classList.remove('display-none');
    adminDashboardBox.classList.add('display-none');
}

function showDashboard() {
    adminLoginBox.classList.add('display-none');
    adminDashboardBox.classList.remove('display-none');
    renderLeadsTable();
}

function renderLeadsTable() {
    const enquiries = JSON.parse(localStorage.getItem('enquiries')) || [];
    leadsTableBody.innerHTML = '';
    
    // Sort descending by date
    enquiries.reverse();

    enquiries.forEach(lead => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${escapeHTML(lead.name)}</strong></td>
            <td><a href="tel:${lead.phone}" style="color:var(--text-silver); text-decoration:none;"><i class="fa-solid fa-phone text-gold"></i> ${escapeHTML(lead.phone)}</a></td>
            <td><span class="special-tag">${escapeHTML(lead.course)}</span></td>
            <td>${escapeHTML(lead.date)}</td>
            <td>
                <a href="https://wa.me/91${lead.phone}?text=Hi%20${encodeURIComponent(lead.name)}%2C%20this%20is%20Sejal%27s%20Academy%20admissions%20office..." target="_blank" class="btn btn-gold btn-xs"><i class="fa-brands fa-whatsapp"></i> Chat</a>
            </td>
        `;
        leadsTableBody.appendChild(tr);
    });

    // Populate Metrics
    metricsTotal.innerText = enquiries.length;
    
    // Count occurrences of courses to find popular
    const counts = {};
    enquiries.forEach(l => {
        counts[l.course] = (counts[l.course] || 0) + 1;
    });
    
    let popularCourse = "General";
    let max = 0;
    for (const key in counts) {
        if (counts[key] > max) {
            max = counts[key];
            popularCourse = key;
        }
    }
    
    // Abbreviate if too long
    if (popularCourse.length > 15) {
        popularCourse = popularCourse.substring(0, 15) + "...";
    }
    metricsPopular.innerText = popularCourse;
    metricsToday.innerText = Math.floor(enquiries.length / 3) + 1; // Simulated active metric
}

// Helper to escape HTML tags
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// Course Tabs Category Filtering
function initCourseTabs() {
    if (!courseTabs) return;
    
    courseTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            // Set active class
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            
            const category = e.target.dataset.category;
            
            // Filter cards
            courseCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        }
    });
}

// Student Gallery Image Category Filtering
function initGalleryFilter() {
    if (!galleryTabs) return;
    
    galleryTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('gallery-tab')) {
            document.querySelectorAll('.gallery-tab').forEach(tab => tab.classList.remove('active'));
            e.target.classList.add('active');
            
            const filter = e.target.dataset.filter;
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.filter === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }
    });
}

// Interactive Before/After Makeup Transformation Slider (Mouse & Touch Events)
function initBeforeAfterSlider() {
    if (!baSlider) return;

    let isDragging = false;

    // Handle mouse and touch dragging
    const onMove = (clientX) => {
        const sliderRect = baSlider.getBoundingClientRect();
        const offsetX = clientX - sliderRect.left;
        let percentage = (offsetX / sliderRect.width) * 100;
        
        // Boundaries
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;
        
        // Update overlay width and handle offset
        afterImageOverlay.style.width = `${100 - percentage}%`;
        sliderHandleBar.style.left = `${percentage}%`;
    };

    // Events
    sliderHandleBar.addEventListener('mousedown', () => { isDragging = true; });
    window.addEventListener('mouseup', () => { isDragging = false; });
    
    baSlider.addEventListener('mousemove', (e) => {
        if (isDragging) onMove(e.clientX);
    });

    // Touch events for mobiles
    sliderHandleBar.addEventListener('touchstart', () => { isDragging = true; });
    window.addEventListener('touchend', () => { isDragging = false; });
    
    baSlider.addEventListener('touchmove', (e) => {
        if (isDragging && e.touches[0]) {
            onMove(e.touches[0].clientX);
        }
    });

    // Also support clicking slider to instantly move
    baSlider.addEventListener('click', (e) => {
        if (e.target !== sliderHandleBar && !sliderHandleBar.contains(e.target)) {
            onMove(e.clientX);
        }
    });
}

// Details Modals Events
function initModalEvents() {
    // Open Modal
    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const courseId = btn.dataset.courseId;
            const courseInfo = coursesDatabase[courseId];
            
            if (courseInfo) {
                // Populate Modal Content
                let syllabusHtml = '';
                courseInfo.syllabus.forEach(item => {
                    syllabusHtml += `<li><i class="fa-solid fa-circle-check text-gold"></i> ${item}</li>`;
                });

                modalBodyContent.innerHTML = `
                    <span class="course-badge-tag">${courseInfo.category}</span>
                    <h2 class="modal-course-title">${courseInfo.title}</h2>
                    
                    <div class="modal-meta-grid">
                        <div class="modal-meta-item">
                            <span>Duration</span>
                            <h4>${courseInfo.duration}</h4>
                        </div>
                        <div class="modal-meta-item">
                            <span>Skill Level</span>
                            <h4>${courseInfo.level}</h4>
                        </div>
                        <div class="modal-meta-item">
                            <span>Certification</span>
                            <h4>${courseInfo.cert}</h4>
                        </div>
                    </div>
                    
                    <h3 class="modal-section-h3">Program Overview</h3>
                    <p class="modal-body-p">${courseInfo.desc}</p>
                    
                    <h3 class="modal-section-h3">What You Will Learn</h3>
                    <ul class="modal-syllabus-list">
                        ${syllabusHtml}
                    </ul>
                    
                    <h3 class="modal-section-h3">Career Opportunities</h3>
                    <p class="modal-body-p">${courseInfo.career}</p>
                    
                    <div class="modal-actions-row">
                        <a href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20enquire%20about%20your%20${encodeURIComponent(courseInfo.title)}%20program." target="_blank" class="btn btn-gold"><i class="fa-brands fa-whatsapp"></i> Chat On WhatsApp</a>
                        <button class="btn btn-outline" id="modal-book-consult-btn">Book Free Callback</button>
                    </div>
                `;

                // Show modal overlay
                courseDetailsModal.classList.remove('display-none');
                
                // Add modal button click callback
                document.getElementById('modal-book-consult-btn').addEventListener('click', () => {
                    courseDetailsModal.classList.add('display-none');
                    // Scroll to form and focus
                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                    document.getElementById('form-course').value = courseInfo.title;
                    document.getElementById('form-name').focus();
                });
            }
        });
    });

    // Close Modal
    modalClose.addEventListener('click', () => {
        courseDetailsModal.classList.add('display-none');
    });

    courseDetailsModal.addEventListener('click', (e) => {
        if (e.target === courseDetailsModal) {
            courseDetailsModal.classList.add('display-none');
        }
    });

    // Quick Enquire Buttons outside details modal
    document.querySelectorAll('.quick-enquire-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const courseName = btn.dataset.courseName;
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            document.getElementById('form-course').value = courseName;
            document.getElementById('form-name').focus();
        });
    });
}

// Testimonials Auto-sliding Carousel
function initTestimonialsSlider() {
    const list = JSON.parse(localStorage.getItem('testimonials')) || mockReviews;
    testimonialsTrack.innerHTML = '';
    
    // Render testimonials from list
    list.forEach((rev, idx) => {
        const activeClass = idx === 0 ? 'active' : '';
        const card = document.createElement('div');
        card.className = `testimonial-card glass-panel ${activeClass}`;
        card.innerHTML = `
            <div class="quote-icon"><i class="fa-solid fa-quote-left"></i></div>
            <p class="testimonial-text">"${escapeHTML(rev.text)}"</p>
            <div class="testimonial-author">
                <div class="chat-avatar" style="width:50px; height:50px; border-radius:50%; background:var(--primary-gold); color:var(--bg-darker); font-weight:700; font-size:1.2rem; display:flex; align-items:center; justify-content:center;">
                    ${rev.name.charAt(0)}
                </div>
                <div class="author-details">
                    <h4 class="author-name">${escapeHTML(rev.name)}</h4>
                    <span class="author-course">${escapeHTML(rev.course)}</span>
                </div>
            </div>
        `;
        testimonialsTrack.appendChild(card);
    });

    // Render Navigation Dots
    testimonialDots.innerHTML = '';
    list.forEach((_, idx) => {
        const dotActive = idx === 0 ? 'active' : '';
        const span = document.createElement('span');
        span.className = `dot ${dotActive}`;
        span.dataset.index = idx;
        testimonialDots.appendChild(span);
    });

    // Slide logic
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    
    if (cards.length === 0) return;

    function goToSlide(index) {
        activeTestimonialIndex = index;
        
        // Move track
        testimonialsTrack.style.transform = `translateX(-${index * 100}%)`;
        
        // Toggle Active styles
        cards.forEach((c, i) => {
            if (i === index) c.classList.add('active');
            else c.classList.remove('active');
        });

        dots.forEach((d, i) => {
            if (i === index) d.classList.add('active');
            else d.classList.remove('active');
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.dataset.index);
            goToSlide(index);
            resetTestimonialTimer();
        });
    });

    function nextSlide() {
        let next = activeTestimonialIndex + 1;
        if (next >= cards.length) next = 0;
        goToSlide(next);
    }

    function resetTestimonialTimer() {
        if (testimonialTimer) clearInterval(testimonialTimer);
        testimonialTimer = setInterval(nextSlide, 5000);
    }

    resetTestimonialTimer();
}

// Lead Generation Form Handler & WhatsApp Integration
function initEnquiryForm() {
    if (!enquiryForm) return;

    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('form-name').value.trim();
        const phone = document.getElementById('form-phone').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const course = document.getElementById('form-course').value;
        const msg = document.getElementById('form-message').value.trim();

        // Create new Lead Object
        const now = new Date();
        const formattedDate = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
        
        const newLead = {
            name,
            phone,
            email,
            course,
            date: formattedDate
        };

        // Save in Local Storage
        const currentLeads = JSON.parse(localStorage.getItem('enquiries')) || [];
        currentLeads.push(newLead);
        localStorage.setItem('enquiries', JSON.stringify(currentLeads));

        // Format WhatsApp Message details
        const waText = `Hi Sejal's International Academy! 🌟 I would like to book a career counselling session.\n\n📝 Details:\n• Name: ${name}\n• Phone: ${phone}\n• Email: ${email}\n• Course: ${course}\n• Questions: ${msg || "None"}\n\nPlease contact me regarding fees and batch dates.`;
        const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(waText)}`;

        // Open WhatsApp
        window.open(waUrl, '_blank');

        // Form feedback
        enquiryForm.reset();
        alert(`Inquiry Submitted! Thank you ${name}. Opening WhatsApp for instant counselling session setup...`);

        // Refresh admin dashboard table if open
        if (isAdminAuthenticated) {
            renderLeadsTable();
        }
    });
}

// AI Beauty Assistant Floating Chatbot Logic (Natural Language Processing)
function initChatWidget() {
    chatTrigger.addEventListener('click', () => {
        chatWindow.classList.toggle('display-none');
        chatInputField.focus();
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.add('display-none');
    });

    chatSendBtn.addEventListener('click', () => {
        handleUserMessage();
    });

    chatInputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserMessage();
        }
    });

    // Suggesion options clicks
    document.querySelectorAll('.chat-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.dataset.question;
            sendChatMessage(question, 'user');
            
            // Remove options row to clean interface
            btn.parentElement.remove();
            
            // Bot Response
            setTimeout(() => {
                botAnalyzeKeywordResponse(question);
            }, 800);
        });
    });
}

function sendChatMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}-msg`;
    msgDiv.innerHTML = `<p>${escapeHTML(text)}</p>`;
    chatMessages.appendChild(msgDiv);
    
    // Scroll container to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleUserMessage() {
    const text = chatInputField.value.trim();
    if (!text) return;

    sendChatMessage(text, 'user');
    chatInputField.value = '';

    // Analyze keyword response
    setTimeout(() => {
        botAnalyzeKeywordResponse(text);
    }, 800);
}

// Basic Keyword Matching Engine for Course Advisor
function botAnalyzeKeywordResponse(inputText) {
    const text = inputText.toLowerCase();
    let reply = "";

    if (text.includes('makeup') || text.includes('bridal') || text.includes('eye') || text.includes('cosmetic')) {
        reply = "We offer 3 elite makeup programs:\n\n1. **Professional Makeup Artistry** (3 Months - Beginner to Pro)\n2. **Bridal Makeup Masterclass** (6 Weeks - airbrush specialty)\n3. **Editorial & Fashion Makeup** (4 Weeks - creative themes)\n\nWould you like me to book a callback for makeup courses?";
    } else if (text.includes('hair') || text.includes('styling') || text.includes('cut') || text.includes('color') || text.includes('balayage')) {
        reply = "Our hair academy is run by Vikram sir, featuring:\n\n1. **Professional Hair Styling** (2 Months - blowdrys, braids, buns)\n2. **Advanced Cut, Color & Chemistry** (3 Months - geometry cuts & global balayage)\n\nWhich styling program interests you more?";
    } else if (text.includes('nail') || text.includes('extension') || text.includes('acrylic') || text.includes('gel')) {
        reply = "For nail care, we run the **Premium Nail Art & Extensions course** (4 Weeks). You'll learn tips overlays, UV gel system building, acrylic structure, and beautiful 3D nail art paintings. Highly demanded in luxury salons!";
    } else if (text.includes('skin') || text.includes('aesthetic') || text.includes('dermatology') || text.includes('facial') || text.includes('spa')) {
        reply = "Our skincare program, **Professional Skin & Aesthetics** (2.5 Months), covers dermis biology, glow peels, electrical facials (Galvanic, High-Frequency), and massage protocols. Great career potential in aesthetic clinics.";
    } else if (text.includes('business') || text.includes('salon') || text.includes('manage') || text.includes('owner') || text.includes('fee')) {
        reply = "For prospective owners, our **Salon Management & Branding** (6 Weeks) teaches floor logistics, bookkeeping, staff systems, inventory, and CRM software tools. Contact our admission desk for total course fee details!";
    } else if (text.includes('place') || text.includes('job') || text.includes('hired') || text.includes('career')) {
        reply = "Yes! Sejal's Academy offers 100% placement assistance. We have placement ties with top luxury salons (Lakme Salon, Geetanjali, L'Oreal professional chains), bridal cosmetic counters, and photography studios.";
    } else if (text.includes('where') || text.includes('location') || text.includes('address') || text.includes('pune')) {
        reply = "Our academy is located at: 3rd Floor, Prestige Signature Plaza, FC Road, Shivaji Nagar, Pune - 411005. Drop by for a free campus tour and speak with Director Sejal Vora!";
    } else {
        reply = "I'm happy to guide you! We offer comprehensive certifications in Makeup Artistry, Hair Styling, Skincare Aesthetics, and Nail Extensions. \n\nTell me: Are you looking to start as an absolute beginner or upgrade your professional skills?";
    }

    sendChatMessage(reply, 'bot');
    
    // Append quick action buttons after bot recommendations
    appendChatActionOptions();
}

function appendChatActionOptions() {
    // Check if options are already present
    const existingOptions = chatMessages.querySelector('.chat-msg-options');
    if (existingOptions) existingOptions.remove();

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'chat-msg-options';
    optionsDiv.innerHTML = `
        <button class="chat-opt-btn" data-question="Book Counselling Callback">Book Call Counselling</button>
        <button class="chat-opt-btn" data-question="Where is the academy located?">Get Academy Address</button>
        <button class="chat-opt-btn" data-question="Tell me about makeup placements">Job Placements info</button>
    `;
    chatMessages.appendChild(optionsDiv);
    
    // Bind click handlers to newly added buttons
    optionsDiv.querySelectorAll('.chat-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.dataset.question;
            sendChatMessage(question, 'user');
            optionsDiv.remove();
            
            if (question.includes("Book")) {
                setTimeout(() => {
                    sendChatMessage("Excellent choice! Please scroll to our Contact Form at the bottom, fill your phone number, and click 'Submit Inquiry'. We will call you immediately! 📞", 'bot');
                }, 600);
            } else {
                setTimeout(() => {
                    botAnalyzeKeywordResponse(question);
                }, 600);
            }
        });
    });
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Mock Newsletter Form submissions
function initNewsletterForm() {
    if (!newsletterBtn) return;
    newsletterBtn.addEventListener('click', () => {
        const val = newsletterInput.value.trim();
        if (val) {
            newsletterInput.value = '';
            newsletterSuccessMsg.classList.remove('display-none');
            setTimeout(() => {
                newsletterSuccessMsg.classList.add('display-none');
            }, 3000);
        }
    });
}
