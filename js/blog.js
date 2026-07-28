const blogSearch = document.getElementById('blogSearch');
const blogGrid = document.getElementById('blogGrid');
const filterButtons = document.querySelectorAll('.blog-filter');

function filterBlog(query, category) {
    const posts = blogGrid.querySelectorAll('.page-card');
    posts.forEach(post => {
        const title = post.querySelector('h3').textContent.toLowerCase();
        const categoryTag = post.dataset.category.toLowerCase();
        const matchesCategory = category === 'All' || categoryTag === category.toLowerCase();
        const matchesSearch = title.includes(query.toLowerCase());
        post.style.display = matchesCategory && matchesSearch ? 'block' : 'none';
    });
}

if (blogSearch) {
    blogSearch.addEventListener('input', () => {
        const query = blogSearch.value.trim();
        const activeButton = document.querySelector('.blog-filter.active');
        const category = activeButton ? activeButton.dataset.category : 'All';
        filterBlog(query, category);
    });
}

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const query = blogSearch ? blogSearch.value.trim() : '';
            filterBlog(query, button.dataset.category);
        });
    });
}
