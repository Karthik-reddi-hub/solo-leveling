// ====================================
// Professional Resume Page Logic with AI
// ====================================

if (document.getElementById('resumeName')) {
    const currentUser = checkAuth();
    const profile = getUserProfile(currentUser);
    
    if (profile) {
        // Basic info
        document.getElementById('resumeName').textContent = profile.fullName || 'YOUR NAME';
        document.getElementById('resumeRole').textContent = profile.targetRole || 'Your Role';
        
        // Profile Photo
        if (profile.photo) {
            document.getElementById('resumePhoto').src = profile.photo;
            document.getElementById('resumePhotoSection').style.display = 'block';
        }
        
        // Contact Information
        let hasContact = false;
        if (profile.phone) {
            document.getElementById('resumePhone').textContent = profile.phone;
            document.getElementById('resumePhoneContact').style.display = 'flex';
            hasContact = true;
        }
        if (profile.location) {
            document.getElementById('resumeLocation').textContent = profile.location;
            document.getElementById('resumeLocationContact').style.display = 'flex';
            hasContact = true;
        }
        if (profile.email) {
            document.getElementById('resumeEmail').textContent = profile.email;
            document.getElementById('resumeEmailContact').style.display = 'flex';
            hasContact = true;
        }
        if (hasContact) {
            document.getElementById('resumeContactSection').style.display = 'flex';
        }
        
        // About Me
        if (profile.about) {
            document.getElementById('resumeAbout').textContent = profile.about;
            document.getElementById('resumeAboutSection').style.display = 'block';
        }
        
        // Skills (Left Sidebar)
        if (profile.skills) {
            const skillsArray = profile.skills.split(',').map(s => s.trim()).filter(s => s);
            const skillsList = document.getElementById('resumeSkills');
            skillsList.innerHTML = '';
            skillsArray.forEach(skill => {
                const li = document.createElement('li');
                li.textContent = skill;
                skillsList.appendChild(li);
            });
            document.getElementById('resumeSkillsSection').style.display = 'block';
        }
        
        // Education (Left Sidebar)
        if (profile.education && profile.education.length > 0) {
            const educationContainer = document.getElementById('resumeEducation');
            educationContainer.innerHTML = '';
            profile.education.forEach(edu => {
                const eduEntry = document.createElement('div');
                eduEntry.className = 'education-entry';
                eduEntry.innerHTML = `
                    <div class="edu-institution-resume">${edu.institution}</div>
                    <div class="edu-degree-resume">${edu.degree}</div>
                    <div class="edu-years-resume">${edu.startYear} - ${edu.endYear}</div>
                `;
                educationContainer.appendChild(eduEntry);
            });
            document.getElementById('resumeEducationSection').style.display = 'block';
        }
        
        // References (Left Sidebar)
        if (profile.references && profile.references.length > 0) {
            const referencesContainer = document.getElementById('resumeReferences');
            referencesContainer.innerHTML = '';
            profile.references.forEach(ref => {
                const refEntry = document.createElement('div');
                refEntry.className = 'reference-entry';
                let contactHtml = '';
                if (ref.contact) {
                    const contactParts = ref.contact.split('\n').filter(c => c.trim());
                    if (contactParts.length > 0) {
                        contactHtml = '<div class="ref-contact-resume">';
                        contactParts.forEach(part => {
                            contactHtml += `<span>${part.trim()}</span>`;
                        });
                        contactHtml += '</div>';
                    } else {
                        contactHtml = `<div class="ref-contact-resume"><span>${ref.contact}</span></div>`;
                    }
                }
                refEntry.innerHTML = `
                    <div class="ref-name-resume">${ref.name}</div>
                    ${ref.organization ? `<div class="ref-org-resume">${ref.organization}</div>` : ''}
                    ${contactHtml}
                `;
                referencesContainer.appendChild(refEntry);
            });
            document.getElementById('resumeReferencesSection').style.display = 'block';
        }
        
        // Work Experience (Main Content)
        if (profile.experience && profile.experience.length > 0) {
            const experienceContainer = document.getElementById('resumeExperience');
            experienceContainer.innerHTML = '';
            profile.experience.forEach(exp => {
                const expEntry = document.createElement('div');
                expEntry.className = 'experience-entry';
                
                // Format responsibilities as bullet list
                const responsibilities = exp.responsibilities.split('\n')
                    .map(r => r.trim())
                    .filter(r => r);
                
                let responsibilitiesHtml = '';
                if (responsibilities.length > 0) {
                    responsibilitiesHtml = '<div class="exp-responsibilities-resume"><ul>';
                    responsibilities.forEach(resp => {
                        // Remove leading bullets if present
                        const cleanResp = resp.replace(/^[-•]\s*/, '');
                        responsibilitiesHtml += `<li>${cleanResp}</li>`;
                    });
                    responsibilitiesHtml += '</ul></div>';
                }
                
                expEntry.innerHTML = `
                    <div class="exp-header-row">
                        <div class="exp-company-resume">${exp.company}</div>
                        <div class="exp-duration-resume">${exp.duration}</div>
                    </div>
                    <div class="exp-role-resume">${exp.role}</div>
                    ${responsibilitiesHtml}
                `;
                experienceContainer.appendChild(expEntry);
            });
            document.getElementById('resumeExperienceSection').style.display = 'block';
        }
    } else {
        alert('No profile data found. Please complete your profile first.');
        window.location.href = 'profile.html';
    }
}
