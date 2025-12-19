// portfolio_script.js - COMPLETE WORKING VERSION

document.addEventListener('DOMContentLoaded', function () {
    console.log('Portfolio script loaded successfully');
    
    /* =============================
       MOBILE MENU
    ============================== */
    console.log('Initializing mobile menu...');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        console.log('Mobile menu elements found');
        
        mobileMenuBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            console.log('Menu button clicked');
            
            navLinks.classList.toggle('active');
            
            if (navLinks.classList.contains('active')) {
                mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
                mobileMenuBtn.setAttribute('aria-expanded', 'true');
                document.body.style.overflow = 'hidden';
            } else {
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking links
        const navLinksList = document.querySelectorAll('.nav-links a');
        if (navLinksList.length > 0) {
            navLinksList.forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                });
            });
        }
        
        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    } else {
        console.warn('Mobile menu elements not found. Make sure your HTML has:');
        console.warn('- <button id="mobileMenuBtn"> with hamburger icon');
        console.warn('- <div id="navLinks"> or similar for navigation links');
    }
    
    /* =============================
       FOOTER YEAR
    ============================== */
    const currentYear = document.getElementById('currentYear');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
        console.log('Footer year updated to:', currentYear.textContent);
    }
    
    /* =============================
       CONTACT FORM
    ============================== */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        console.log('Contact form found');
        
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[name="name"]')?.value.trim();
            const email = this.querySelector('input[name="email"]')?.value.trim();
            const message = this.querySelector('textarea[name="message"]')?.value.trim();
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields before submitting.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Show success message
            alert(`Thank you for your message, ${name}! I'll get back to you soon at ${email}.`);
            
            // Reset form
            this.reset();
            
            console.log('Contact form submitted:', { name, email });
        });
    }
    
    /* =============================
       SMOOTH SCROLL
    ============================== */
    console.log('Setting up smooth scroll...');
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    console.log('Found anchor links:', anchorLinks.length);
    
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#' || href === '#!') {
                return;
            }
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                console.log('Scrolling to:', href);
                
                // Calculate header height
                const header = document.querySelector('header');
                const headerHeight = header ? header.offsetHeight : 80;
                
                // Calculate target position
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                // Smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page jump
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
                
                // Close mobile menu if open
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    if (mobileMenuBtn) {
                        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                        mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    }
                    document.body.style.overflow = '';
                }
            } else {
                console.warn('Smooth scroll target not found:', href);
            }
        });
    });
    
    /* =============================
       PROJECT DATA
    ============================== */
    const projectData = [
    {
        id: 1,
        title: "Introduction to Computing",
        description: "Microsoft Word document creation and formatting project demonstrating proficiency in document design and formatting techniques.",
        technologies: ["Microsoft Word", "Documentation", "Formatting"],
        documentUrl: "documents/cce101/assessment1.pdf",
        downloadUrl: "documents/cce101/assessment1.pdf",
        fileType: "PDF",
        fileSize: "2.5 MB",
        pages: "15",
        date: "May 2023"
    },
    {
        id: 2,
        title: "Computer Programming 2",
        description: "Java programming project demonstrating Object-Oriented Programming principles including inheritance, polymorphism, and encapsulation.",
        technologies: ["Java"],
        documentUrl: "documents/cce103.pdf",
        downloadUrl: "documents/cce103.pdf",
        fileType: "PDF",
        fileSize: "3.2 MB",
        pages: "25",
        date: "June 2023"
    },
    {
        id: 3,
        title: "Information Management",
        description: "Complete database system with Entity-Relationship Diagram (ERD) design and SQL implementation for data management.",
        technologies: ["MySQL", "SQL", "ER Diagram", "Database Design"],
        documentUrl: "documents/cce104/CAMPILAN_PRAC2.jpg",
        downloadUrl: "documents/cce104/CAMPILAN_PRAC2.jpg",
        fileType: "Image",
        fileSize: "4.1 MB",
        pages: "32",
        date: "July 2023"
    },
    {
        id: 4,
        title: "Data Structures & Algorithms",
        description: "Implementation of hashing techniques and performance analysis of various data structures and algorithms.",
        technologies: ["Algorithms", "Hashing", "Data Structures"],
        documentUrl: "documents/cce105/Group_F_hashing.pdf",
        downloadUrl: "documents/cce105/Group_F_hashing.pdf",
        fileType: "PDF",
        fileSize: "2.8 MB",
        pages: "28",
        date: "August 2023"
    },
    {
        id: 5,
        title: "Data Analytics",
        description: "A comprehensive data analysis project involving data cleaning, anomaly detection, and outlier identification using Python libraries like Pandas and Matplotlib.",
        technologies: ["Python", "Pandas", "Matplotlib"],
        documentUrl: "documents/cce106/data_analytics.pdf",
        downloadUrl: "documents/cce106/data_analytics.pdf",
        fileType: "PDF",
        fileSize: "3.5 MB",
        pages: "30",
        date: "September 2023"
    },
    {
        id: 6,
        title: "IT Elective 1",
        description: "An in-depth study of operating systems, focusing on system architecture, processes, and resource management.",
        technologies: ["Virtual Box", "OS Concepts"],
        documentUrl: "documents/it_elective_1/Copy of Campilan_Lab_Act#3.pdf",
        downloadUrl: "documents/it_elective_1/Copy of Campilan_Lab_Act#3.pdf",
        fileType: "PDF",
        fileSize: "4 MB",
        pages: "35",
        date: "October 2023"
    },
    {
        id: 7,
        title: "IT Elective 2",
        description: "A project focused on object-oriented programming (OOP) principles, aimed at developing efficient and scalable software solutions.",
        technologies: ["OOP", "Java"],
        documentUrl: "documents/it_elective_2/Campilan_SJ.pdf",
        downloadUrl: "documents/it_elective_2/Campilan_SJ.pdf",
        fileType: "PDF",
        fileSize: "3.8 MB",
        pages: "33",
        date: "November 2023"
    },
    {
        id: 8,
        title: "Networking 1",
        description: "A project focused on designing network topologies for efficient communication in a J&T delivery system, emphasizing the importance of network architecture.",
        technologies: ["Networking", "Topology"],
        documentUrl: "documents/networking_1/Networking Plan.pdf",
        downloadUrl: "documents/networking_1/Networking Plan.pdf",
        fileType: "PDF",
        fileSize: "3.1 MB",
        pages: "27",
        date: "December 2023"
    },
    {
        id: 9,
        title: "Human-Computer Interaction",
        description: "A platform designed to evaluate user experience through usability testing, incorporating eye-tracking simulation and detailed user behavior analysis for optimizing interfaces.",
        technologies: ["UI/UX Design", "Usability Testing"],
        documentUrl: "documents/cce110/hci.pdf",
        downloadUrl: "documents/cce110/hci.pdf",
        fileType: "PDF",
        fileSize: "2.9 MB",
        pages: "26",
        date: "January 2024"
    },
    {
        id: 10,
        title: "Professional Track for IT 3",
        description: "A hands-on mobile development project using Android Studio, focused on building robust, feature-rich mobile applications for diverse user needs.",
        technologies: ["Android Studio", "Mobile Development"],
        documentUrl: "documents/it_9a/Emergify(1).pdf",
        downloadUrl: "documents/it_9a/Emergify(1).pdf",
        fileType: "PDF",
        fileSize: "3.6 MB",
        pages: "34",
        date: "February 2024"
    },
    {
        id: 11,
        title: "Mobile Development",
        description: "A cross-platform mobile task manager app that supports push notifications, offline functionality, and seamless synchronization across devices, built using Flutter and Dart.",
        technologies: ["Flutter", "Dart", "Cross-Platform"],
        documentUrl: "documents/cce112/mobile_dev.pdf",
        downloadUrl: "documents/cce112/mobile_dev.pdf",
        fileType: "PDF",
        fileSize: "4 MB",
        pages: "36",
        date: "March 2024"
    }
];

    
    console.log('Loaded project data:', projectData.length, 'projects');
    
    /* =============================
       CREATE MODAL DYNAMICALLY
    ============================== */
    console.log('Creating modal...');
    
    // Check if modal already exists
    let modal = document.getElementById('projectModal');
    
    if (!modal) {
        // Create modal HTML
        const modalHTML = `
            <div class="modal" id="projectModal">
                <div class="modal-overlay"></div>
                <div class="modal-content">
                    <button class="close-modal" aria-label="Close modal">
                        <i class="fas fa-times"></i>
                    </button>
                    <h2 class="modal-title" id="modalTitle">Project Details</h2>
                    <div class="modal-body" id="modalBody">
                        <p>Loading project details...</p>
                    </div>
                </div>
            </div>
        `;
        
        // Insert modal into body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        modal = document.getElementById('projectModal');
        console.log('Modal created successfully');
    }
    
    // Get modal elements
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const closeModalBtn = modal.querySelector('.close-modal');
    const modalOverlay = modal.querySelector('.modal-overlay');
    
    /* =============================
       MODAL FUNCTIONS
    ============================== */
    function openProjectModal(projectId) {
        console.log('Opening modal for project ID:', projectId);
        
        // Find the project
        const project = projectData.find(p => p.id === projectId);
        
        if (!project) {
            console.error('Project not found with ID:', projectId);
            alert('Project details not available.');
            return;
        }
        
        // Update modal content
        modalTitle.textContent = project.title;
        
        modalBody.innerHTML = `
            <div class="project-modal-content">
                <div class="project-description">
                    <h3>Description</h3>
                    <p>${project.description}</p>
                </div>
                
                <div class="project-technologies">
                    <h3>Technologies Used</h3>
                    <div class="tech-tags">
                        ${project.technologies.map(tech => 
                            `<span class="tech-tag">${tech}</span>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="project-preview">
                    <h3>Document Preview</h3>
                    <div class="preview-container">
                        <iframe 
                            src="${project.documentUrl}" 
                            class="document-preview-frame"
                            title="Preview of ${project.title}"
                            loading="lazy"
                            allow="autoplay"
                        ></iframe>
                        <p class="preview-note">Note: This is a preview. Download for full access.</p>
                    </div>
                </div>
                
                <div class="project-meta">
                    <h3>Project Details</h3>
                    <div class="meta-grid">
                        <div class="meta-item">
                            <span class="meta-label">Date Completed:</span>
                            <span class="meta-value">${project.date}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Pages:</span>
                            <span class="meta-value">${project.pages}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">File Size:</span>
                            <span class="meta-value">${project.fileSize}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">File Type:</span>
                            <span class="meta-value">${project.fileType}</span>
                        </div>
                    </div>
                </div>
                
                <div class="project-actions">
                    <a href="${project.downloadUrl}" 
                       class="btn btn-primary" 
                       download="${project.title.replace(/\s+/g, '_')}.pdf">
                        <i class="fas fa-download"></i> Download PDF
                    </a>
                    <a href="${project.documentUrl}" 
                       class="btn btn-secondary" 
                       target="_blank" 
                       rel="noopener noreferrer">
                        <i class="fas fa-external-link-alt"></i> Open in New Tab
                    </a>
                    <button class="btn btn-outline close-modal-btn">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            </div>
        `;
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add active class with slight delay for animation
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        
        // Store current active element for focus return
        modal._previousActiveElement = document.activeElement;
        
        // Focus first focusable element in modal
        setTimeout(() => {
            const focusable = modal.querySelector('button, a, input, textarea');
            if (focusable) focusable.focus();
        }, 50);
        
        console.log('Modal opened successfully');
    }
    
    function closeProjectModal() {
        console.log('Closing modal');
        
        modal.classList.remove('active');
        
        // Wait for animation before hiding
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
            
            // Return focus to previous element
            if (modal._previousActiveElement) {
                modal._previousActiveElement.focus();
            }
        }, 300);
    }
    
    /* =============================
       MODAL EVENT LISTENERS
    ============================== */
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeProjectModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeProjectModal);
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeProjectModal();
        }
    });
    
    // Close modal when clicking close button inside modal body
    modal.addEventListener('click', function (e) {
        if (e.target.classList.contains('close-modal-btn')) {
            closeProjectModal();
        }
    });
    
    /* =============================
       PROJECT BUTTON SETUP
    ============================== */
    console.log('Setting up project buttons...');
    
    // Method 1: Look for buttons with class 'view-project'
    let projectButtons = document.querySelectorAll('.view-project, .project-btn, #projects .btn');
    
    // If no buttons found, look for any button in projects section
    if (projectButtons.length === 0) {
        projectButtons = document.querySelectorAll('#projects button');
    }
    
    // If still no buttons, look for any elements that might be project cards
    if (projectButtons.length === 0) {
        const projectCards = document.querySelectorAll('.project-card, .project-item');
        projectCards.forEach((card, index) => {
            const btn = document.createElement('button');
            btn.className = 'btn view-project-btn';
            btn.textContent = 'View Project';
            btn.setAttribute('data-project-id', index + 1);
            card.appendChild(btn);
        });
        projectButtons = document.querySelectorAll('.view-project-btn');
    }
    
    console.log('Found project buttons:', projectButtons.length);
    
    // Add click event to each button
    projectButtons.forEach((button, index) => {
        // Determine project ID
        let projectId = button.getAttribute('data-project-id');
        
        if (!projectId) {
            // Try to get from parent or calculate
            projectId = index + 1;
        }
        
        // Convert to number
        projectId = parseInt(projectId);
        
        // Verify project exists
        if (projectId > 0 && projectId <= projectData.length) {
            button.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                openProjectModal(projectId);
            });
            
            // Add data attribute for reference
            button.setAttribute('data-project-id', projectId);
            
            console.log(`Button ${index + 1} linked to project ID: ${projectId}`);
        } else {
            console.warn(`No project data for ID: ${projectId}`);
            button.style.opacity = '0.5';
            button.style.cursor = 'not-allowed';
            button.addEventListener('click', function (e) {
                e.preventDefault();
                alert('Project details coming soon!');
            });
        }
    });
    
    /* =============================
       ADD CSS FOR MODAL (if not already in CSS file)
    ============================== */
    if (!document.getElementById('modal-styles')) {
        const modalStyles = document.createElement('style');
        modalStyles.id = 'modal-styles';
        modalStyles.textContent = `
            .modal {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .modal.active {
                opacity: 1;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
            }
            
            .modal-content {
                position: relative;
                background: white;
                width: 90%;
                max-width: 900px;
                max-height: 90vh;
                margin: 5vh auto;
                padding: 2rem;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                overflow-y: auto;
                transform: translateY(-20px);
                transition: transform 0.3s ease;
            }
            
            .modal.active .modal-content {
                transform: translateY(0);
            }
            
            .close-modal {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #666;
                padding: 0.5rem;
                line-height: 1;
                z-index: 10;
            }
            
            .close-modal:hover {
                color: #333;
            }
            
            .modal-title {
                margin-top: 0;
                margin-bottom: 1.5rem;
                color: #2c3e50;
                border-bottom: 2px solid #3498db;
                padding-bottom: 0.5rem;
            }
            
            .project-modal-content > * {
                margin-bottom: 2rem;
            }
            
            .tech-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                margin-top: 0.5rem;
            }
            
            .tech-tag {
                background: #e8f4fc;
                color: #2980b9;
                padding: 0.25rem 0.75rem;
                border-radius: 20px;
                font-size: 0.9rem;
                font-weight: 500;
            }
            
            .document-preview-frame {
                width: 100%;
                height: 500px;
                border: 1px solid #ddd;
                border-radius: 5px;
                margin: 1rem 0;
            }
            
            .preview-note {
                font-size: 0.9rem;
                color: #666;
                font-style: italic;
                text-align: center;
                margin-top: 0.5rem;
            }
            
            .meta-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
                margin-top: 1rem;
            }
            
            .meta-item {
                background: #f8f9fa;
                padding: 1rem;
                border-radius: 5px;
                border-left: 4px solid #3498db;
            }
            
            .meta-label {
                display: block;
                font-weight: 600;
                color: #2c3e50;
                margin-bottom: 0.25rem;
            }
            
            .meta-value {
                color: #34495e;
            }
            
            .project-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 1rem;
                justify-content: center;
                margin-top: 2rem;
                padding-top: 2rem;
                border-top: 1px solid #eee;
            }
            
            .btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                padding: 0.75rem 1.5rem;
                border-radius: 5px;
                text-decoration: none;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                border: none;
                font-size: 1rem;
            }
            
            .btn-primary {
                background: #3498db;
                color: white;
            }
            
            .btn-primary:hover {
                background: #2980b9;
                transform: translateY(-2px);
            }
            
            .btn-secondary {
                background: #2ecc71;
                color: white;
            }
            
            .btn-secondary:hover {
                background: #27ae60;
                transform: translateY(-2px);
            }
            
            .btn-outline {
                background: transparent;
                color: #7f8c8d;
                border: 2px solid #bdc3c7;
            }
            
            .btn-outline:hover {
                background: #f8f9fa;
                color: #34495e;
            }
            
            @media (max-width: 768px) {
                .modal-content {
                    width: 95%;
                    padding: 1.5rem;
                    margin: 2vh auto;
                }
                
                .document-preview-frame {
                    height: 300px;
                }
                
                .project-actions {
                    flex-direction: column;
                }
                
                .btn {
                    width: 100%;
                    justify-content: center;
                }
            }
        `;
        document.head.appendChild(modalStyles);
        console.log('Modal styles injected');
    }
    
    /* =============================
       DEBUGGING HELPERS
    ============================== */
    console.log('=== PORTFOLIO SCRIPT INITIALIZED ===');
    console.log('Elements found:');
    console.log('- Mobile Menu Button:', mobileMenuBtn ? '✓' : '✗');
    console.log('- Nav Links:', navLinks ? '✓' : '✗');
    console.log('- Contact Form:', contactForm ? '✓' : '✗');
    console.log('- Current Year:', currentYear ? '✓' : '✗');
    console.log('- Project Modal:', modal ? '✓' : '✗');
    console.log('- Project Buttons:', projectButtons.length);
    console.log('====================================');
    
    // Test function to verify script is working
    window.testPortfolioScript = function () {
        console.log('=== TESTING PORTFOLIO SCRIPT ===');
        console.log('1. Mobile menu toggle:', mobileMenuBtn ? 'Available' : 'Missing');
        console.log('2. Project modal:', modal ? 'Available' : 'Missing');
        console.log('3. Project data loaded:', projectData.length, 'projects');
        console.log('4. Try opening project 1 modal...');
        
        if (projectData.length > 0) {
            openProjectModal(1);
            setTimeout(() => {
                console.log('Modal should be open now');
                console.log('Close modal with ESC key or click X button');
            }, 500);
        }
        
        return 'Portfolio script test completed';
    };
    
    // Expose functions for debugging
    window.debugPortfolio = {
        openModal: openProjectModal,
        closeModal: closeProjectModal,
        getProjectData: () => projectData,
        test: () => console.log('Portfolio script is loaded and running')
    };
});