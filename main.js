// ===========================
// NAVIGATION FUNCTIONALITY
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Hamburger menu toggle
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link on page load
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// ===========================
// SCROLL EFFECTS
// ===========================
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header?.classList.add('scrolled');
    } else {
        header?.classList.remove('scrolled');
    }
});

// ===========================
// FORM HANDLING
// ===========================

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Store in localStorage (for demo purposes)
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
        submissions.push({
            ...data,
            timestamp: new Date().toLocaleString()
        });
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
        
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Newsletter Form
function handleNewsletter(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    const newsletters = JSON.parse(localStorage.getItem('newsletters')) || [];
    if (!newsletters.includes(email)) {
        newsletters.push(email);
        localStorage.setItem('newsletters', JSON.stringify(newsletters));
        showNotification('Successfully subscribed to newsletter!', 'success');
        e.target.reset();
    } else {
        showNotification('Email already subscribed!', 'info');
    }
}

// ===========================
// TEAM MEMBER MANAGEMENT
// ===========================
const addMemberBtn = document.getElementById('addMemberBtn');
const addMemberModal = document.getElementById('addMemberModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const addMemberForm = document.getElementById('addMemberForm');
const skillInput = document.getElementById('skillInput');
const skillsList = document.getElementById('skillsList');
const memberImage = document.getElementById('memberImage');
const imagePreview = document.getElementById('imagePreview');

let currentSkills = [];

// Open modal
addMemberBtn?.addEventListener('click', () => {
    addMemberModal.classList.add('active');
});

// Close modal
closeModal?.addEventListener('click', () => {
    addMemberModal.classList.remove('active');
});

cancelBtn?.addEventListener('click', () => {
    addMemberModal.classList.remove('active');
});

// Close modal on outside click
addMemberModal?.addEventListener('click', (e) => {
    if (e.target === addMemberModal) {
        addMemberModal.classList.remove('active');
    }
});

// Image preview
memberImage?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const imageHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; gap: 15px;">
                    <img src="${event.target.result}" alt="Preview" style="max-width: 200px; max-height: 200px; border-radius: 12px; border: 2px solid #2563eb; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                    <button type="button" class="btn btn-secondary btn-small" onclick="document.getElementById('memberImage').click(); return false;">
                        <i class="fas fa-camera"></i> Change Image
                    </button>
                </div>
            `;
            imagePreview.innerHTML = imageHTML;
            imagePreview.style.marginTop = '20px';
            imagePreview.style.textAlign = 'center';
        };
        reader.readAsDataURL(file);
    }
});

// Make file upload area clickable
const fileUploadArea = document.querySelector('.file-upload');
fileUploadArea?.addEventListener('click', () => {
    memberImage?.click();
});

// Prevent default drag behavior
fileUploadArea?.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUploadArea.style.borderColor = '#1e40af';
    fileUploadArea.style.background = 'rgba(37, 99, 235, 0.15)';
});

fileUploadArea?.addEventListener('dragleave', (e) => {
    e.preventDefault();
    fileUploadArea.style.borderColor = '#2563eb';
    fileUploadArea.style.background = 'rgba(37, 99, 235, 0.05)';
});

fileUploadArea?.addEventListener('drop', (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        memberImage.files = files;
        const event = new Event('change', { bubbles: true });
        memberImage.dispatchEvent(event);
    }
    fileUploadArea.style.borderColor = '#2563eb';
    fileUploadArea.style.background = 'rgba(37, 99, 235, 0.05)';
});

// Add skills
skillInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        const skill = skillInput.value.trim();
        if (skill && !currentSkills.includes(skill)) {
            currentSkills.push(skill);
            renderSkills();
            skillInput.value = '';
        }
    }
});

function renderSkills() {
    skillsList.innerHTML = currentSkills.map(skill => `
        <div class="skill-item">
            <span>${skill}</span>
            <button type="button" onclick="removeSkill('${skill}')" class="remove-skill">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function removeSkill(skill) {
    currentSkills = currentSkills.filter(s => s !== skill);
    renderSkills();
}

// Submit member form
addMemberForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('memberName').value;
    const role = document.getElementById('memberRole').value;
    const bio = document.getElementById('memberBio').value;
    const image = imagePreview.querySelector('img')?.src || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop';
    
    // Store in localStorage
    const members = JSON.parse(localStorage.getItem('teamMembers')) || [];
    const newMember = {
        id: Date.now(),
        name,
        role,
        bio,
        image,
        skills: currentSkills,
        joinDate: new Date().toLocaleString()
    };
    members.push(newMember);
    localStorage.setItem('teamMembers', JSON.stringify(members));

    // Add to DOM (include id so it can be deleted later)
    addTeamMemberToDOM(newMember);
    
    showNotification(`${name} has been added to the team!`, 'success');
    
    // Reset form
    addMemberForm.reset();
    currentSkills = [];
    skillsList.innerHTML = '';
    imagePreview.innerHTML = '';
    addMemberModal.classList.remove('active');
});

function addTeamMemberToDOM(member) {
    const teamGrid = document.querySelector('.team-grid');
    if (teamGrid) {
        const memberCard = document.createElement('div');
        memberCard.className = 'team-member-card';
        memberCard.dataset.memberId = member.id;
        memberCard.innerHTML = `
            <div class="member-image">
                <img src="${member.image}" alt="${member.name}">
            </div>
            <div class="member-info">
                <h3>${member.name}</h3>
                <p class="member-role">${member.role}</p>
                <p class="member-bio">${member.bio}</p>
                <div class="member-skills">
                    ${member.skills.map(skill => `<span class="skill">${skill}</span>`).join('')}
                </div>
                <div class="member-actions">
                    <button type="button" class="btn btn-danger btn-small delete-member" data-id="${member.id}">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                    <div class="social-links">
                        <a href="#" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        <a href="#" title="Twitter"><i class="fab fa-twitter"></i></a>
                    </div>
                </div>
            </div>
        `;

        // Attach delete handler
        setTimeout(() => {
            const deleteBtn = memberCard.querySelector('.delete-member');
            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => {
                    deleteMember(member.id, memberCard);
                });
            }
        }, 0);

        teamGrid.insertBefore(memberCard, teamGrid.firstChild);
    }
}

function deleteMember(id, memberCard) {
    const members = JSON.parse(localStorage.getItem('teamMembers')) || [];
    const updated = members.filter(m => m.id !== id);
    localStorage.setItem('teamMembers', JSON.stringify(updated));
    if (memberCard && memberCard.remove) memberCard.remove();
    showNotification('Member removed.', 'success');
}

// Load stored team members on page load
window.addEventListener('DOMContentLoaded', () => {
    const storedMembers = JSON.parse(localStorage.getItem('teamMembers')) || [];
    storedMembers.forEach(member => {
        addTeamMemberToDOM(member);
    });
});

// ===========================
// FAQ ACCORDION
// ===========================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const isActive = answer.classList.contains('active');
        
        // Close all other answers
        faqQuestions.forEach(q => {
            const a = q.nextElementSibling;
            a.classList.remove('active');
            q.classList.remove('active');
        });
        
        // Toggle current answer
        if (!isActive) {
            answer.classList.add('active');
            question.classList.add('active');
        }
    });
});

// ===========================
// SMOOTH SCROLLING
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// NOTIFICATION SYSTEM
// ===========================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <p>${message}</p>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification styles dynamically
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--white);
        border-radius: 8px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 15px;
        min-width: 300px;
        z-index: 9999;
        opacity: 0;
        transform: translateX(400px);
        transition: all 0.3s ease;
    }
    
    .notification.show {
        opacity: 1;
        transform: translateX(0);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification-success {
        border-left: 4px solid var(--secondary);
    }
    
    .notification-success i {
        color: var(--secondary);
    }
    
    .notification-error {
        border-left: 4px solid var(--danger);
    }
    
    .notification-error i {
        color: var(--danger);
    }
    
    .notification-info {
        border-left: 4px solid var(--primary);
    }
    
    .notification-info i {
        color: var(--primary);
    }
    
    @media (max-width: 768px) {
        .notification {
            min-width: auto;
            width: calc(100% - 40px);
            right: 20px;
        }
    }
`;
document.head.appendChild(style);

// ===========================
// ANIMATION ON SCROLL
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all feature cards, service cards, etc.
document.querySelectorAll('.feature-card, .service-card, .team-member-card, .testimonial-card, .pricing-card, .value-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    observer.observe(el);
});

// Add animation style
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .animate-in {
        animation: slideInUp 0.6s ease forwards !important;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animationStyle);

// ===========================
// COUNTERS FOR STATS
// ===========================
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.dataset.suffix || '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.dataset.suffix || '');
        }
    }, 30);
};

// Observe stat boxes
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statsInSection = entry.target.querySelectorAll('.stat-number');
            statsInSection.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stats-grid, .hero-stats').forEach(section => {
    statObserver.observe(section);
});

// ===========================
// FORM VALIDATION
// ===========================
const validateForm = (form) => {
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.style.borderColor = 'var(--danger)';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
};

// ===========================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ===========================
window.handleNewsletter = handleNewsletter;
window.removeSkill = removeSkill;
