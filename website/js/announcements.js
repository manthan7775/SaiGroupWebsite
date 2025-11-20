// Announcements Management System
class AnnouncementManager {
    constructor() {
        this.announcements = [];
        this.dataFile = 'data/announcements.json';
    }

    // Load announcements from JSON
    async loadAnnouncements() {
        try {
            const response = await fetch(this.dataFile);
            const data = await response.json();
            this.announcements = data.announcements || [];
            return this.announcements;
        } catch (error) {
            console.error('Error loading announcements:', error);
            return [];
        }
    }

    // Get active announcements sorted by date
    getActiveAnnouncements() {
        return this.announcements
            .filter(ann => ann.active)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // Get high priority announcements for ticker
    getHighPriorityAnnouncements() {
        return this.announcements
            .filter(ann => ann.active && ann.priority === 'high')
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // Format date
    formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    // Get category badge color
    getCategoryColor(category) {
        const colors = {
            'Admissions': '#8B1538',
            'Important': '#dc2626',
            'News': '#1e3a8a',
            'Events': '#C19A6B',
            'Scholarships': '#059669',
            'Exams': '#7c3aed'
        };
        return colors[category] || '#6b7280';
    }

    // Display announcement ticker (scrolling banner)
    displayAnnouncementTicker() {
        const tickerContainer = document.getElementById('announcement-ticker');
        if (!tickerContainer) return;

        const highPriorityAnnouncements = this.getHighPriorityAnnouncements();
        
        if (highPriorityAnnouncements.length === 0) {
            tickerContainer.style.display = 'none';
            return;
        }

        let tickerHTML = '<div class="ticker-content">';
        highPriorityAnnouncements.forEach(ann => {
            tickerHTML += `
                <span class="ticker-item" onclick="announcementManager.openAnnouncementModal(${ann.id})" style="cursor: pointer;">
                    <strong>${ann.title}</strong> - ${ann.content}
                </span>
            `;
        });
        tickerHTML += '</div>';
        
        tickerContainer.innerHTML = tickerHTML;
    }

    // Display announcement cards
    displayAnnouncementCards(limit = null) {
        const cardsContainer = document.getElementById('announcement-cards');
        if (!cardsContainer) return;

        let announcements = this.getActiveAnnouncements();
        if (limit) {
            announcements = announcements.slice(0, limit);
        }

        if (announcements.length === 0) {
            cardsContainer.innerHTML = '<p class="no-announcements">No announcements at this time.</p>';
            return;
        }

        let cardsHTML = '';
        announcements.forEach(ann => {
            cardsHTML += `
                <div class="announcement-card" data-category="${ann.category}" data-id="${ann.id}" onclick="announcementManager.openAnnouncementModal(${ann.id})" style="cursor: pointer;">
                    <div class="announcement-header">
                        <span class="announcement-category" style="background: ${this.getCategoryColor(ann.category)}">
                            ${ann.category}
                        </span>
                        <span class="announcement-date">${this.formatDate(ann.date)}</span>
                    </div>
                    <h3 class="announcement-title">${ann.title}</h3>
                    <p class="announcement-content">${ann.content}</p>
                    ${ann.priority === 'high' ? '<span class="priority-badge">Important</span>' : ''}
                </div>
            `;
        });

        cardsContainer.innerHTML = cardsHTML;
    }

    // Open announcement in full screen modal
    openAnnouncementModal(id) {
        const announcement = this.announcements.find(a => a.id === id);
        if (!announcement) return;

        // Create modal if it doesn't exist
        let modal = document.getElementById('announcement-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'announcement-modal';
            modal.className = 'announcement-modal';
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div class="announcement-modal-content">
                <button class="announcement-modal-close" onclick="announcementManager.closeAnnouncementModal()">&times;</button>
                <div class="announcement-modal-header">
                    <span class="announcement-category-large" style="background: ${this.getCategoryColor(announcement.category)}">
                        ${announcement.category}
                    </span>
                    <span class="announcement-date-large">${this.formatDate(announcement.date)}</span>
                </div>
                <h1 class="announcement-title-large">${announcement.title}</h1>
                <div class="announcement-content-large">${announcement.content}</div>
                ${announcement.priority === 'high' ? '<span class="priority-badge-large">Important</span>' : ''}
            </div>
        `;

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Close announcement modal
    closeAnnouncementModal() {
        const modal = document.getElementById('announcement-modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // Save announcements to localStorage (for admin panel)
    saveToLocalStorage() {
        localStorage.setItem('announcements', JSON.stringify(this.announcements));
    }

    // Load from localStorage
    loadFromLocalStorage() {
        const stored = localStorage.getItem('announcements');
        if (stored) {
            this.announcements = JSON.parse(stored);
            return true;
        }
        return false;
    }

    // Add new announcement (admin function)
    addAnnouncement(announcement) {
        const newId = Math.max(...this.announcements.map(a => a.id), 0) + 1;
        const newAnnouncement = {
            id: newId,
            ...announcement,
            date: new Date().toISOString().split('T')[0]
        };
        this.announcements.unshift(newAnnouncement);
        this.saveToLocalStorage();
        return newAnnouncement;
    }

    // Update announcement (admin function)
    updateAnnouncement(id, updatedData) {
        const index = this.announcements.findIndex(a => a.id === id);
        if (index !== -1) {
            this.announcements[index] = { ...this.announcements[index], ...updatedData };
            this.saveToLocalStorage();
            return true;
        }
        return false;
    }

    // Delete announcement (admin function)
    deleteAnnouncement(id) {
        this.announcements = this.announcements.filter(a => a.id !== id);
        this.saveToLocalStorage();
    }

    // Toggle announcement active status (admin function)
    toggleActive(id) {
        const announcement = this.announcements.find(a => a.id === id);
        if (announcement) {
            announcement.active = !announcement.active;
            this.saveToLocalStorage();
            return announcement.active;
        }
        return false;
    }
}

// Initialize announcement manager
const announcementManager = new AnnouncementManager();

// Load and display announcements on page load
document.addEventListener('DOMContentLoaded', async () => {
    // Try to load from localStorage first (for admin updates)
    if (!announcementManager.loadFromLocalStorage()) {
        // If not in localStorage, load from JSON file
        await announcementManager.loadAnnouncements();
        announcementManager.saveToLocalStorage();
    }
    
    // Display ticker if on homepage
    if (document.getElementById('announcement-ticker')) {
        announcementManager.displayAnnouncementTicker();
    }
    
    // Display announcement cards
    if (document.getElementById('announcement-cards')) {
        const limit = document.getElementById('announcement-cards').dataset.limit;
        announcementManager.displayAnnouncementCards(limit ? parseInt(limit) : null);
    }

    // Add event listener for closing modal on outside click
    document.addEventListener('click', function(e) {
        const modal = document.getElementById('announcement-modal');
        if (modal && e.target === modal) {
            announcementManager.closeAnnouncementModal();
        }
    });

    // Add event listener for closing modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            announcementManager.closeAnnouncementModal();
        }
    });
});
