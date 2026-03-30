alert("Bem-vindo ao NETFLIX!");

const profileLinks = document.querySelectorAll('.profiles .profile a');

profileLinks.forEach(link => {
    link.addEventListener('click', event => {
        const profile = link.closest('.profile');
        if (!profile) return;

        const nameElement = profile.querySelector('p');
        const imgElement = profile.querySelector('img');

        if (nameElement && imgElement) {
            localStorage.setItem('perfilAtivoNome', nameElement.textContent.trim());
            localStorage.setItem('perfilAtivoImagem', imgElement.src);
        }

        // Navegação segue normalmente para catalogo/catalogo.html
    });
});
