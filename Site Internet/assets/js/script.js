document.addEventListener('DOMContentLoaded', function() {
    // Initialize testimonies array from localStorage or create empty array
    let testimonies = JSON.parse(localStorage.getItem('cultureSwapTestimonies')) || [];
    
    // Form submission for adding new testimony
    const addTestimonyForm = document.getElementById('addTestimonyForm');
    if (addTestimonyForm) {
        addTestimonyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const country = document.getElementById('country').value;
            const language = document.getElementById('language').value;
            const testimonyText = document.getElementById('testimony').value;
            
            // Create new testimony object
            const newTestimony = {
                id: Date.now(), // Unique ID based on timestamp
                name: name,
                country: country,
                language: language,
                text: testimonyText,
                date: new Date().toISOString(),
                likes: 0
            };
            
            // Add to array and save to localStorage
            testimonies.unshift(newTestimony); // Add to beginning of array
            localStorage.setItem('cultureSwapTestimonies', JSON.stringify(testimonies));
            
            // Reset form
            addTestimonyForm.reset();
            
            // Show success message
            alert('Merci pour votre témoignage! / Thank you for your testimony!');
            
            // Update displayed testimonies
            if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
                displayRecentTestimonies();
            }
        });
    }
    
    // Display recent testimonies on homepage
    function displayRecentTestimonies() {
        const container = document.getElementById('testimonies-container');
        if (!container) return;
        
        // Clear existing content
        container.innerHTML = '';
        
        // Get 3 most recent testimonies
        const recentTestimonies = testimonies.slice(0, 3);
        
        if (recentTestimonies.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center">
                    <p class="text-muted">Aucun témoignage pour le moment. Soyez le premier à partager!</p>
                    <p class="text-muted">No testimonies yet. Be the first to share!</p>
                </div>
            `;
            return;
        }
        
        // Display each testimony
        recentTestimonies.forEach(testimony => {
            const testimonyElement = createTestimonyCard(testimony);
            container.appendChild(testimonyElement);
        });
    }
    
    // Display filtered testimonies on explore page
    function displayFilteredTestimonies(filters = {}) {
        const container = document.getElementById('filtered-testimonies');
        if (!container) return;
        
        // Clear existing content
        container.innerHTML = '';
        
        // Apply filters
        let filteredTestimonies = [...testimonies];
        
        if (filters.country) {
            filteredTestimonies = filteredTestimonies.filter(t => t.country === filters.country);
        }
        
        if (filters.language) {
            filteredTestimonies = filteredTestimonies.filter(t => t.language === filters.language);
        }
        
        if (filteredTestimonies.length === 0) {
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-info-circle fa-3x text-muted mb-3"></i>
                    <p class="text-muted">Aucun témoignage ne correspond à vos critères.</p>
                    <p class="text-muted">No testimonies match your criteria.</p>
                </div>
            `;
            return;
        }
        
        // Display all filtered testimonies
        filteredTestimonies.forEach(testimony => {
            const testimonyElement = createTestimonyCard(testimony, true);
            container.appendChild(testimonyElement);
        });
    }
    
    // Create a testimony card element
    function createTestimonyCard(testimony, fullWidth = false) {
        const colClass = fullWidth ? 'col-lg-12 mb-4' : 'col-md-4 mb-4';
        
        // Get country flag (simplified for this example)
        const countryFlag = getCountryFlag(testimony.country);
        
        // Format date
        const date = new Date(testimony.date);
        const formattedDate = date.toLocaleDateString('fr-FR', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        // Create card
        const card = document.createElement('div');
        card.className = colClass;
        card.innerHTML = `
            <div class="card testimony-card h-100">
                <div class="card-body">
                    <div class="d-flex align-items-center mb-3">
                        ${countryFlag}
                        <div>
                            <h5 class="card-title mb-0">${testimony.name}</h5>
                            <small class="text-muted">
                                <i class="fas fa-map-marker-alt me-1"></i>${testimony.country}
                                <span class="mx-2">•</span>
                                <i class="fas fa-calendar-alt me-1"></i>${formattedDate}
                            </small>
                        </div>
                    </div>
                    <p class="card-text">${testimony.text}</p>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <span class="badge bg-light text-dark">
                            <i class="fas fa-language me-1"></i>
                            ${getLanguageName(testimony.language)}
                        </span>
                        <button class="btn btn-sm btn-outline-primary like-btn" data-id="${testimony.id}">
                            <i class="far fa-thumbs-up me-1"></i>
                            <span class="like-count">${testimony.likes}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        return card;
    }
    
    // Helper function to get country flag (simplified for this example)
    function getCountryFlag(country) {
        const countryCodes = {
            'Senegal': 'sn',
            'France': 'fr',
            'USA': 'us',
            'Japan': 'jp',
            'Brazil': 'br',
            'India': 'in',
            'South Africa': 'za',
            'Morocco': 'ma',
            'Canada': 'ca',
            'Australia': 'au'
        };
        
        const code = countryCodes[country] || 'globe';
        return `<i class="fas fa-flag me-2" title="${country}"></i>`;
    }
    
    // Helper function to get full language name
    function getLanguageName(langCode) {
        const languages = {
            'french': 'Français',
            'english': 'English',
            'spanish': 'Español',
            'arabic': 'العربية'
        };
        return languages[langCode] || langCode;
    }
    
    // Filter form submission on explore page
    const filterForm = document.getElementById('filterForm');
    if (filterForm) {
        filterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const filters = {
                country: document.getElementById('filterCountry').value,
                language: document.getElementById('filterLanguage').value,
                theme: document.getElementById('filterTheme').value
            };
            
            displayFilteredTestimonies(filters);
        });
        
        // Also display all testimonies when page loads
        displayFilteredTestimonies();
    }
    
    // Like button functionality (event delegation)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('like-btn') || e.target.closest('.like-btn')) {
            const button = e.target.classList.contains('like-btn') ? e.target : e.target.closest('.like-btn');
            const testimonyId = parseInt(button.getAttribute('data-id'));
            
            // Find testimony and increment likes
            const testimonyIndex = testimonies.findIndex(t => t.id === testimonyId);
            if (testimonyIndex !== -1) {
                testimonies[testimonyIndex].likes++;
                localStorage.setItem('cultureSwapTestimonies', JSON.stringify(testimonies));
                
                // Update like count display
                const likeCount = button.querySelector('.like-count');
                if (likeCount) {
                    likeCount.textContent = testimonies[testimonyIndex].likes;
                }
                
                // Disable button to prevent multiple likes
                button.disabled = true;
                button.classList.remove('btn-outline-primary');
                button.classList.add('btn-primary');
            }
        }
    });
    
    // Initialize display based on current page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        displayRecentTestimonies();
    } else if (window.location.pathname.includes('explore.html')) {
        displayFilteredTestimonies();
    }
    
    // Register Service Worker for offline functionality
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').then(registration => {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            }).catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
        });
    }
});