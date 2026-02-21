const teamMembers = [
    { name: "عبدالله الزبيدي", role: "رئيس النادي", whatsapp: "https://wa.me/967776212233" },
    { name: "صلاح الدين عبد الوهاب", role: "نائب الرئيس", whatsapp: "https://wa.me/967778495815" },
    { name: "فاطمة باثالث", role: "الأمين العام", whatsapp: "https://wa.me/967737790274" },
    { name: "عبير كليم", role: "مسؤولة العلاقات", whatsapp: "https://wa.me/967730282220" },
    { name: "صفية بونمي", role: "نائبة مسؤولة العلاقات", whatsapp: "https://wa.me/967730324310" },
    { name: "حمزة بالسود", role: "مسؤول المالية", whatsapp: "https://wa.me/967716451088" },
    { name: "وزيرة باوزير", role: "نائبة المالية ومسؤولة الصندوق", whatsapp: "https://wa.me/967773862345" },
    { name: "مريم بن بريك", role: "مسؤولة الإعلام", whatsapp: "https://wa.me/967772180265" },
    { name: "منى لحمدي", role: "نائبة مسؤولة الإعلام", whatsapp: "https://wa.me/967736552404" },
    { name: "أسماء باراس", role: "مسؤولة البرامج والمشاريع", whatsapp: "https://wa.me/967778532932" },
    { name: "ريم خرصان", role: "نائبة مسؤولة البرامج والمشاريع", whatsapp: "https://wa.me/967734551610" },
    { name: "عبدالله صبيح", role: "مسؤول التنظيم", whatsapp: "https://wa.me/967772666820" },
];

// Function to render team members
function renderTeamMembers() {
    const teamGrid = document.getElementById('team-grid');
    
    teamMembers.forEach((member, index) => {
        const card = document.createElement('div');
        card.className = 'team-card';
        
        card.innerHTML = `
            <h2 class="member-name">${member.name}</h2>
            <span class="member-role">${member.role}</span>
            <a href="${member.whatsapp}" target="_blank" rel="noopener noreferrer" class="whatsapp-link">
                <i class="fab fa-whatsapp"></i>
            </a>
        `;
        teamGrid.appendChild(card);
    });
}

// Render when page loads
document.addEventListener('DOMContentLoaded', renderTeamMembers);
