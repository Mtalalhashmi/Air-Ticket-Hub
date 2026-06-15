const includeFragment = async (selector, url) => {
    const placeholder = document.querySelector(selector);
    if (!placeholder) return;
    const response = await fetch(url);
    if (!response.ok) return;
    const html = await response.text();
    placeholder.innerHTML = html;
};

const setActiveNav = () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.site-nav a').forEach(link => {
        const linkPage = link.getAttribute('href').split('#')[0] || 'index.html';
        link.classList.toggle('active', (linkPage === currentPage) || (currentPage === '' && linkPage === 'index.html'));
    });
};

window.addEventListener('DOMContentLoaded', async () => {
    await includeFragment('#global-header', 'header.html');
    await includeFragment('#global-footer', 'footer.html');
    setActiveNav();
});
