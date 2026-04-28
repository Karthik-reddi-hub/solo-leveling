// ====================================
// Main Application Logic
// Uses localStorage for all data storage
// ====================================

// Check authentication on protected pages
function checkAuth() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    const currentPage = window.location.pathname.split('/').pop();

    // If not logged in and not on login page, redirect to login
    if (!loggedInUser && currentPage !== 'login.html' && currentPage !== '') {
        window.location.href = 'login.html';
        return null;
    }

    return loggedInUser;
}

// Get user profile data
function getUserProfile(username) {
    const profiles = JSON.parse(localStorage.getItem('profiles')) || {};
    return profiles[username] || null;
}

// Save user profile data
function saveUserProfile(username, profileData) {
    const profiles = JSON.parse(localStorage.getItem('profiles')) || {};
    profiles[username] = {
        ...profileData,
        updatedAt: new Date().toISOString()
    };
    localStorage.setItem('profiles', JSON.stringify(profiles));
}

// Logout function
function logout() {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'login.html';
}

// ====================================
// Profile Page Logic
// ====================================

if (document.getElementById('profileForm')) {
    const currentUser = checkAuth();
    const profileForm = document.getElementById('profileForm');

    // Profile photo handling
    let currentPhoto = null;

    document.getElementById('photoInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                currentPhoto = event.target.result;
                document.getElementById('photoPreview').src = currentPhoto;
                document.getElementById('removePhotoBtn').style.display = 'inline-block';
            };
            reader.readAsDataURL(file);
        }
    });

    window.removePhoto = function () {
        currentPhoto = null;
        document.getElementById('photoPreview').src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%234a9eff'/%3E%3Ctext x='50' y='60' text-anchor='middle' fill='white' font-size='40' font-family='Arial'%3E?%3C/text%3E%3C/svg%3E";
        document.getElementById('removePhotoBtn').style.display = 'none';
        document.getElementById('photoInput').value = '';
    };

    // Dynamic entry management
    let educationCount = 0;
    let experienceCount = 0;
    let projectCount = 0;
    let referenceCount = 0;

    window.addEducationEntry = function () {
        const id = educationCount++;
        const container = document.getElementById('educationEntries');
        const entry = document.createElement('div');
        entry.className = 'multi-entry';
        entry.id = `education-${id}`;
        entry.innerHTML = `
            <div class="entry-header">
                <h3>Education ${id + 1}</h3>
                <button type="button" class="remove-entry-btn" onclick="removeEntry('education-${id}')">&times;</button>
            </div>
            <div class="form-group">
                <label>Institution Name *</label>
                <input type="text" name="edu_institution_${id}" required placeholder="University/College name">
            </div>
            <div class="form-group">
                <label>Degree / Course *</label>
                <input type="text" name="edu_degree_${id}" required placeholder="Bachelor's in Computer Science">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Year *</label>
                    <input type="text" name="edu_start_${id}" required placeholder="2018">
                </div>
                <div class="form-group">
                    <label>End Year *</label>
                    <input type="text" name="edu_end_${id}" required placeholder="2022">
                </div>
            </div>
        `;
        container.appendChild(entry);
    };

    window.addExperienceEntry = function () {
        const id = experienceCount++;
        const container = document.getElementById('experienceEntries');
        const entry = document.createElement('div');
        entry.className = 'multi-entry';
        entry.id = `experience-${id}`;
        entry.innerHTML = `
            <div class="entry-header">
                <h3>Experience ${id + 1}</h3>
                <button type="button" class="remove-entry-btn" onclick="removeEntry('experience-${id}')">&times;</button>
            </div>
            <div class="form-group">
                <label>Company Name *</label>
                <input type="text" name="exp_company_${id}" required placeholder="Company name">
            </div>
            <div class="form-group">
                <label>Role *</label>
                <input type="text" name="exp_role_${id}" required placeholder="Software Engineer">
            </div>
            <div class="form-group">
                <label>Duration *</label>
                <input type="text" name="exp_duration_${id}" required placeholder="Jan 2020 - Present">
            </div>
            <div class="form-group">
                <label>Responsibilities * <span class="hint">(one per line)</span></label>
                <div style="position: relative;">
                    <textarea name="exp_responsibilities_${id}" id="exp_responsibilities_${id}" rows="3" required placeholder="- Led development team\n- Implemented new features\n- Improved system performance"></textarea>
                    <button type="button" class="ai-btn-floating" onclick="enhanceWithAI('exp_responsibilities_${id}', 'experience')">✨ Enhance</button>
                </div>
            </div>
        `;
        container.appendChild(entry);
    };

    window.addProjectEntry = function () {
        const id = projectCount++;
        const container = document.getElementById('projectEntries');
        const entry = document.createElement('div');
        entry.className = 'multi-entry';
        entry.id = `project-${id}`;
        entry.innerHTML = `
            <div class="entry-header">
                <h3>Project ${id + 1}</h3>
                <button type="button" class="remove-entry-btn" onclick="removeEntry('project-${id}')">&times;</button>
            </div>
            <div class="form-group">
                <label>Project Name *</label>
                <input type="text" name="proj_name_${id}" id="proj_name_${id}" required placeholder="E-commerce Platform">
            </div>
            <div class="form-group">
                <label>Description *</label>
                <div style="position: relative;">
                    <textarea name="proj_description_${id}" id="proj_description_${id}" rows="3" required placeholder="Brief description of the project"></textarea>
                    <button type="button" class="ai-btn-floating" onclick="enhanceWithAI('proj_description_${id}', 'projects')">✨ Enhance</button>
                </div>
            </div>
            <div class="form-group">
                <label>Technologies Used *</label>
                <input type="text" name="proj_tech_${id}" id="proj_tech_${id}" required placeholder="React, Node.js, MongoDB">
            </div>
        `;
        container.appendChild(entry);
    };

    window.addReferenceEntry = function () {
        const id = referenceCount++;
        const container = document.getElementById('referenceEntries');
        const entry = document.createElement('div');
        entry.className = 'multi-entry';
        entry.id = `reference-${id}`;
        entry.innerHTML = `
            <div class="entry-header">
                <h3>Reference ${id + 1}</h3>
                <button type="button" class="remove-entry-btn" onclick="removeEntry('reference-${id}')">&times;</button>
            </div>
            <div class="form-group">
                <label>Name</label>
                <input type="text" name="ref_name_${id}" placeholder="John Doe">
            </div>
            <div class="form-group">
                <label>Organization</label>
                <input type="text" name="ref_org_${id}" placeholder="Company/University">
            </div>
            <div class="form-group">
                <label>Contact Information</label>
                <input type="text" name="ref_contact_${id}" placeholder="email@example.com or +1 234 567 8900">
            </div>
        `;
        container.appendChild(entry);
    };

    window.removeEntry = function (entryId) {
        const entry = document.getElementById(entryId);
        if (entry) {
            entry.remove();
        }
    };

    // Load existing profile data if available
    const existingProfile = getUserProfile(currentUser);
    if (existingProfile) {
        // Basic info
        document.getElementById('fullName').value = existingProfile.fullName || '';
        document.getElementById('targetRole').value = existingProfile.targetRole || '';
        document.getElementById('email').value = existingProfile.email || '';
        document.getElementById('phone').value = existingProfile.phone || '';
        document.getElementById('location').value = existingProfile.location || '';
        document.getElementById('about').value = existingProfile.about || '';
        document.getElementById('tagline').value = existingProfile.tagline || '';
        document.getElementById('skills').value = existingProfile.skills || '';

        // Photo
        if (existingProfile.photo) {
            currentPhoto = existingProfile.photo;
            document.getElementById('photoPreview').src = currentPhoto;
            document.getElementById('removePhotoBtn').style.display = 'inline-block';
        }

        // Education
        if (existingProfile.education && existingProfile.education.length > 0) {
            existingProfile.education.forEach((edu) => {
                addEducationEntry();
                const id = educationCount - 1;
                document.querySelector(`[name="edu_institution_${id}"]`).value = edu.institution;
                document.querySelector(`[name="edu_degree_${id}"]`).value = edu.degree;
                document.querySelector(`[name="edu_start_${id}"]`).value = edu.startYear;
                document.querySelector(`[name="edu_end_${id}"]`).value = edu.endYear;
            });
        }

        // Experience
        if (existingProfile.experience && existingProfile.experience.length > 0) {
            existingProfile.experience.forEach((exp) => {
                addExperienceEntry();
                const id = experienceCount - 1;
                document.querySelector(`[name="exp_company_${id}"]`).value = exp.company;
                document.querySelector(`[name="exp_role_${id}"]`).value = exp.role;
                document.querySelector(`[name="exp_duration_${id}"]`).value = exp.duration;
                document.querySelector(`[name="exp_responsibilities_${id}"]`).value = exp.responsibilities;
            });
        }

        // Projects
        if (existingProfile.projects && existingProfile.projects.length > 0) {
            existingProfile.projects.forEach((proj) => {
                addProjectEntry();
                const id = projectCount - 1;
                document.querySelector(`[name="proj_name_${id}"]`).value = proj.name;
                document.querySelector(`[name="proj_description_${id}"]`).value = proj.description;
                document.querySelector(`[name="proj_tech_${id}"]`).value = proj.technologies;
            });
        }

        // References
        if (existingProfile.references && existingProfile.references.length > 0) {
            existingProfile.references.forEach((ref) => {
                addReferenceEntry();
                const id = referenceCount - 1;
                document.querySelector(`[name="ref_name_${id}"]`).value = ref.name;
                document.querySelector(`[name="ref_org_${id}"]`).value = ref.organization;
                document.querySelector(`[name="ref_contact_${id}"]`).value = ref.contact;
            });
        }
    }

    // Add initial entries if none exist
    if (educationCount === 0) addEducationEntry();
    if (experienceCount === 0) addExperienceEntry();
    if (projectCount === 0) addProjectEntry();

    // Handle profile form submission
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect education entries
        const education = [];
        for (let i = 0; i < educationCount; i++) {
            const institution = document.querySelector(`[name="edu_institution_${i}"]`);
            if (institution && document.getElementById(`education-${i}`)) {
                education.push({
                    institution: institution.value.trim(),
                    degree: document.querySelector(`[name="edu_degree_${i}"]`).value.trim(),
                    startYear: document.querySelector(`[name="edu_start_${i}"]`).value.trim(),
                    endYear: document.querySelector(`[name="edu_end_${i}"]`).value.trim()
                });
            }
        }

        // Collect experience entries
        const experience = [];
        for (let i = 0; i < experienceCount; i++) {
            const company = document.querySelector(`[name="exp_company_${i}"]`);
            if (company && document.getElementById(`experience-${i}`)) {
                experience.push({
                    company: company.value.trim(),
                    role: document.querySelector(`[name="exp_role_${i}"]`).value.trim(),
                    duration: document.querySelector(`[name="exp_duration_${i}"]`).value.trim(),
                    responsibilities: document.querySelector(`[name="exp_responsibilities_${i}"]`).value.trim()
                });
            }
        }

        // Collect project entries
        const projects = [];
        for (let i = 0; i < projectCount; i++) {
            const name = document.querySelector(`[name="proj_name_${i}"]`);
            if (name && document.getElementById(`project-${i}`)) {
                projects.push({
                    name: name.value.trim(),
                    description: document.querySelector(`[name="proj_description_${i}"]`).value.trim(),
                    technologies: document.querySelector(`[name="proj_tech_${i}"]`).value.trim()
                });
            }
        }

        // Collect reference entries
        const references = [];
        for (let i = 0; i < referenceCount; i++) {
            const name = document.querySelector(`[name="ref_name_${i}"]`);
            if (name && document.getElementById(`reference-${i}`) && name.value.trim()) {
                references.push({
                    name: name.value.trim(),
                    organization: document.querySelector(`[name="ref_org_${i}"]`).value.trim(),
                    contact: document.querySelector(`[name="ref_contact_${i}"]`).value.trim()
                });
            }
        }

        const profileData = {
            fullName: document.getElementById('fullName').value.trim(),
            targetRole: document.getElementById('targetRole').value,
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            location: document.getElementById('location').value.trim(),
            about: document.getElementById('about').value.trim(),
            tagline: document.getElementById('tagline').value.trim(),
            skills: document.getElementById('skills').value.trim(),
            photo: currentPhoto,
            education: education,
            experience: experience,
            projects: projects,
            references: references
        };

        // Save profile to localStorage
        saveUserProfile(currentUser, profileData);

        // Show success message
        alert('Profile saved successfully!');

        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    });
}

// ====================================
// Dashboard Page Logic
// ====================================

if (document.getElementById('profileName')) {
    const currentUser = checkAuth();
    const profile = getUserProfile(currentUser);

    if (profile) {
        document.getElementById('profileName').textContent = profile.fullName || '-';
        document.getElementById('profileRole').textContent = profile.targetRole || '-';
        document.getElementById('profileSkills').textContent = profile.skills || '-';
        document.getElementById('profileProjects').textContent = profile.projects || '-';
        document.getElementById('profileExperience').textContent = profile.experience || '-';
    } else {
        // No profile data, redirect to profile page
        alert('Please complete your profile first.');
        window.location.href = 'profile.html';
    }
}

// Edit profile function
function editProfile() {
    window.location.href = 'profile.html';
}

// Generate Resume function
function generateResume() {
    window.location.href = 'resume.html';
}

// Generate Portfolio function
function generatePortfolio() {
    window.location.href = 'portfolio.html';
}

// ====================================
// Resume Page Logic
// ====================================

if (document.getElementById('resumeName') && window.location.pathname.includes('resume.html')) {
    const currentUser = checkAuth();
    const profile = getUserProfile(currentUser);

    if (profile) {
        document.getElementById('resumeName').textContent = profile.fullName || 'Your Name';
        document.getElementById('resumeRole').textContent = profile.targetRole || 'Your Role';

        // Format skills as tags
        const skillsContainer = document.getElementById('resumeSkills');
        if (profile.skills) {
            const skillsArray = profile.skills.split(',').map(s => s.trim()).filter(s => s);
            skillsContainer.innerHTML = '';
            skillsArray.forEach(skill => {
                const skillTag = document.createElement('span');
                skillTag.className = 'skill-tag';
                skillTag.textContent = skill;
                skillsContainer.appendChild(skillTag);
            });
        } else {
            skillsContainer.textContent = 'Your skills will appear here...';
        }

        document.getElementById('resumeProjects').textContent = profile.projects || 'Your projects will appear here...';
        document.getElementById('resumeExperience').textContent = profile.experience || 'Your experience will appear here...';
    } else {
        alert('No profile data found. Please complete your profile first.');
        window.location.href = 'profile.html';
    }
}

// ====================================
// Portfolio Page Logic
// ====================================

if (document.getElementById('portfolioName')) {
    const currentUser = checkAuth();
    const profile = getUserProfile(currentUser);

    if (profile) {
        // Basic info
        document.getElementById('portfolioName').textContent = profile.fullName || 'Your Name';
        document.getElementById('portfolioRole').textContent = profile.targetRole || 'Your Role';

        // Profile Photo
        if (profile.photo) {
            document.getElementById('portfolioPhoto').src = profile.photo;
            document.getElementById('photoSection').style.display = 'block';
        }

        // Contact Information
        let hasContact = false;
        if (profile.email) {
            document.getElementById('portfolioEmail').textContent = profile.email;
            document.getElementById('emailContact').style.display = 'flex';
            hasContact = true;
        }
        if (profile.phone) {
            document.getElementById('portfolioPhone').textContent = profile.phone;
            document.getElementById('phoneContact').style.display = 'flex';
            hasContact = true;
        }
        if (profile.location) {
            document.getElementById('portfolioLocation').textContent = profile.location;
            document.getElementById('locationContact').style.display = 'flex';
            hasContact = true;
        }
        if (hasContact) {
            document.getElementById('contactSection').style.display = 'flex';
        }

        // About Me
        if (profile.about) {
            document.getElementById('portfolioAbout').textContent = profile.about;
            document.getElementById('aboutSection').style.display = 'block';
        }

        // Skills (Left Column)
        if (profile.skills) {
            const skillsArray = profile.skills.split(',').map(s => s.trim()).filter(s => s);
            const skillsContainer = document.getElementById('portfolioSkills');
            skillsContainer.innerHTML = '';
            skillsArray.forEach(skill => {
                const skillItem = document.createElement('div');
                skillItem.className = 'skill-bullet';
                skillItem.textContent = skill;
                skillsContainer.appendChild(skillItem);
            });
            document.getElementById('skillsSection').style.display = 'block';
        }

        // Education (Left Column)
        if (profile.education && profile.education.length > 0) {
            const educationContainer = document.getElementById('portfolioEducation');
            educationContainer.innerHTML = '';
            profile.education.forEach(edu => {
                const eduItem = document.createElement('div');
                eduItem.className = 'education-item';
                eduItem.innerHTML = `
                    <div class="edu-degree">${edu.degree}</div>
                    <div class="edu-institution">${edu.institution}</div>
                    <div class="edu-years">${edu.startYear} - ${edu.endYear}</div>
                `;
                educationContainer.appendChild(eduItem);
            });
            document.getElementById('educationSection').style.display = 'block';
        }

        // References (Left Column)
        if (profile.references && profile.references.length > 0) {
            const referencesContainer = document.getElementById('portfolioReferences');
            referencesContainer.innerHTML = '';
            profile.references.forEach(ref => {
                const refItem = document.createElement('div');
                refItem.className = 'reference-item';
                refItem.innerHTML = `
                    <div class="ref-name">${ref.name}</div>
                    ${ref.organization ? `<div class="ref-org">${ref.organization}</div>` : ''}
                    ${ref.contact ? `<div class="ref-contact">${ref.contact}</div>` : ''}
                `;
                referencesContainer.appendChild(refItem);
            });
            document.getElementById('referencesSection').style.display = 'block';
        }

        // Work Experience (Right Column)
        if (profile.experience && profile.experience.length > 0) {
            const experienceContainer = document.getElementById('portfolioExperience');
            experienceContainer.innerHTML = '';
            profile.experience.forEach(exp => {
                const expItem = document.createElement('div');
                expItem.className = 'experience-item';

                // Format responsibilities as bullet points
                const responsibilities = exp.responsibilities.split('\n')
                    .map(r => r.trim())
                    .filter(r => r)
                    .map(r => r.startsWith('-') || r.startsWith('•') ? r : '• ' + r)
                    .join('<br>');

                expItem.innerHTML = `
                    <div class="exp-header">
                        <div>
                            <div class="exp-role">${exp.role}</div>
                            <div class="exp-company">${exp.company}</div>
                        </div>
                        <div class="exp-duration">${exp.duration}</div>
                    </div>
                    <div class="exp-responsibilities">${responsibilities}</div>
                `;
                experienceContainer.appendChild(expItem);
            });
            document.getElementById('experienceSection').style.display = 'block';
        }

        // Projects (Right Column)
        if (profile.projects && profile.projects.length > 0) {
            const projectsContainer = document.getElementById('portfolioProjects');
            projectsContainer.innerHTML = '';
            profile.projects.forEach(proj => {
                const projItem = document.createElement('div');
                projItem.className = 'project-item';
                projItem.innerHTML = `
                    <div class="proj-name">${proj.name}</div>
                    <div class="proj-description">${proj.description}</div>
                    <div class="proj-tech"><strong>Technologies:</strong> ${proj.technologies}</div>
                `;
                projectsContainer.appendChild(projItem);
            });
            document.getElementById('projectsSection').style.display = 'block';
        }
    } else {
        alert('No profile data found. Please complete your profile first.');
        window.location.href = 'profile.html';
    }
}

// ====================================
// AI Enhancement Logic
// ====================================
async function enhanceWithAI(fieldId, type) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    const btn = document.querySelector(`button[onclick="enhanceWithAI('${fieldId}', '${type}')"]`);
    if (!btn) return;

    const originalText = btn.innerHTML;
    btn.innerHTML = 'Generating...';
    btn.classList.add('ai-loading');
    btn.disabled = true;

    try {
        const baseUrl = 'http://localhost:5001/ai';
        let payload = {};

        if (type === 'hero-tagline') {
            payload = {
                name: document.getElementById('fullName').value,
                role: document.getElementById('targetRole').value,
                skills: document.getElementById('skills').value
            };
        } else if (type === 'about') {
            payload = {
                text: field.value,
                role: document.getElementById('targetRole').value,
                skills: document.getElementById('skills').value
            };
        } else if (type === 'experience') {
            payload = { responsibilities: field.value };
        } else if (type === 'projects') {
            const id = fieldId.split('_').pop();
            const nameInput = document.getElementById(`proj_name_${id}`);
            const techInput = document.getElementById(`proj_tech_${id}`);
            payload = {
                name: nameInput ? nameInput.value : '',
                description: field.value,
                technologies: techInput ? techInput.value : ''
            };
        }

        const response = await fetch(`${baseUrl}/${type}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.content) {
            field.value = data.content;
            field.style.borderColor = '#6366f1';
            setTimeout(() => field.style.borderColor = '', 2000);
        } else {
            alert('AI Enhancement failed: ' + (data.error || 'Unknown error'));
        }

    } catch (error) {
        console.error('AI Error:', error);
        alert('Failed to connect to AI service. Ensure backend is running.');
    } finally {
        btn.innerHTML = originalText;
        btn.classList.remove('ai-loading');
        btn.disabled = false;
    }
}

async function optimizeUserProfile() {
    const currentUser = checkAuth();
    if (!currentUser) return;

    if (!confirm("✨ AI Auto-Improve\n\nThis will use AI to rewrite your Tagline, About Me, Experience, and Projects sections to make them more professional.\n\nThis will OVERWRITE your current profile data. Continue?")) {
        return;
    }

    const btn = document.getElementById('aiOptimizeBtn');
    const originalText = btn ? btn.innerHTML : '✨ AI Auto-Improve';
    if (btn) {
        btn.innerHTML = '✨ Optimizing...';
        btn.disabled = true;
        btn.classList.add('ai-loading');
    }

    try {
        const profile = getUserProfile(currentUser);
        const baseUrl = 'http://localhost:5001/ai';

        const response = await fetch(`${baseUrl}/optimize-profile`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profile)
        });

        const data = await response.json();

        if (response.ok) {
            // merge cached data with new data
            const newProfile = {
                ...profile,
                tagline: data.tagline,
                about: data.about,
                experience: data.experience, // Ensure this matches array format
                projects: data.projects
            };

            saveUserProfile(currentUser, newProfile);
            alert('Profile Optimized Successfully! reloading...');
            location.reload();
        } else {
            throw new Error(data.error || 'Optimization failed');
        }
    } catch (error) {
        console.error("Optimization Error:", error);
        alert("Failed to optimize profile: " + error.message);
    } finally {
        if (btn) {
            btn.innerHTML = originalText;
            btn.disabled = false;
            btn.classList.remove('ai-loading');
        }
    }
}
