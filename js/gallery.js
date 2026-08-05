const galleryItems = [
    { id: 1, title: 'Montessori Activity', category: 'Montessori Activities', src: 'assets/teachers/ashwini.png' },
    { id: 2, title: 'Learning Circle', category: 'Classroom Learning', src: 'assets/teachers/sravanthi.png' },
    { id: 3, title: 'Sensorial Exploration', category: 'Sensorial Activities', src: 'assets/teachers/ashwini.png' },
    { id: 4, title: 'Practical Life', category: 'Practical Life', src: 'assets/teachers/sravanthi.png' },
    { id: 5, title: 'Art & Craft', category: 'Art & Craft', src: 'assets/teachers/ashwini.png' },
    { id: 6, title: 'Outdoor Play', category: 'Outdoor Play', src: 'assets/teachers/sravanthi.png' },
    { id: 7, title: 'Celebration Morning', category: 'Celebrations', src: 'assets/teachers/ashwini.png' },
    { id: 8, title: 'School Event', category: 'Events', src: 'assets/teachers/sravanthi.png' },
    { id: 9, title: 'Sports Time', category: 'Sports', src: 'assets/teachers/ashwini.png' },
    { id: 10, title: 'Campus View', category: 'Campus', src: 'assets/centerdirector/s.vdeepthi.jpg' },
    { id: 11, title: 'Parent Participation', category: 'Parent Participation', src: 'assets/teachers/sravanthi.png' },
    { id: 12, title: 'Daycare Routine', category: 'Daycare Activities', src: 'assets/teachers/ashwini.png' }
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
