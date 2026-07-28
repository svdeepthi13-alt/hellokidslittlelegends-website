const galleryItems = [
    { id: 1, title: 'Sunlit Campus Courtyard', category: 'Campus', src: 'https://picsum.photos/seed/campus1/800/1100' },
    { id: 2, title: 'Montessori Activities', category: 'Activities', src: 'https://picsum.photos/seed/activities1/800/950' },
    { id: 3, title: 'Practical Life Skills', category: 'Practical Life', src: 'https://picsum.photos/seed/practicallife1/800/1050' },
    { id: 4, title: 'Sensorial Play', category: 'Sensorial', src: 'https://picsum.photos/seed/sensorial1/800/900' },
    { id: 5, title: 'Language Exploration', category: 'Language', src: 'https://picsum.photos/seed/language1/800/1000' },
    { id: 6, title: 'Mathematics Discovery', category: 'Mathematics', src: 'https://picsum.photos/seed/math1/800/970' },
    { id: 7, title: 'Cultural Learning', category: 'Culture', src: 'https://picsum.photos/seed/culture1/800/920' },
    { id: 8, title: 'STEM Discovery', category: 'STEM', src: 'https://picsum.photos/seed/stem1/800/980' },
    { id: 9, title: 'School Event Moment', category: 'Events', src: 'https://picsum.photos/seed/events1/800/1080' },
    { id: 10, title: 'Sports Day Fun', category: 'Sports', src: 'https://picsum.photos/seed/sports1/800/940' },
    { id: 11, title: 'Summer Camp Adventure', category: 'Summer Camp', src: 'https://picsum.photos/seed/summercamp1/800/1020' },
    { id: 12, title: 'Day Care Comfort', category: 'Day Care', src: 'https://picsum.photos/seed/daycare1/800/1000' },
    { id: 13, title: 'Campus Library', category: 'Campus', src: 'https://picsum.photos/seed/campus2/800/930' },
    { id: 14, title: 'Practical Life Workshop', category: 'Practical Life', src: 'https://picsum.photos/seed/practicallife2/800/1060' },
    { id: 15, title: 'Language Circle Time', category: 'Language', src: 'https://picsum.photos/seed/language2/800/1010' },
    { id: 16, title: 'STEM Exploration Table', category: 'STEM', src: 'https://picsum.photos/seed/stem2/800/980' }
];

const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function renderGallery(filter = 'All') {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = galleryItems
        .filter(item => filter === 'All' || item.category === filter)
        .map(item => `
            <article class="gallery-card glass-card gallery-masonry-card" data-id="${item.id}" data-title="${item.title}">
                <div class="gallery-card-image">
                    <img src="${item.src}" alt="${item.title}" loading="lazy">
                </div>
                <div class="gallery-card-label">
                    <span>${item.title}</span>
                    <small>${item.category}</small>
                </div>
            </article>
        `).join('');
    document.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('click', () => {
            const item = galleryItems.find(image => image.id === Number(card.dataset.id));
            if (!item) return;
            lightboxImage.src = item.src;
            lightboxCaption.textContent = item.title;
            lightbox.classList.remove('hidden');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });
}

function activateFilterButton(button) {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            activateFilterButton(button);
            renderGallery(button.dataset.filter);
        });
    });
}

function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

renderGallery();
