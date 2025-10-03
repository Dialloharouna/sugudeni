/* script.js */
document.addEventListener('DOMContentLoaded', () => {

    const buyButtons = document.querySelectorAll('.btn-buy');
    const whatsappNumbers = ['905526300817', '905376008159'];

    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Affiche une boîte de dialogue pour demander à l'utilisateur de choisir un numéro
            const choice = prompt("Veuillez choisir un numéro WhatsApp pour votre commande :\n1. 71454805\n2. 76813459\n\nEntrez 1 ou 2.");

            let selectedWhatsappNumber;
            // Vérifie le choix de l'utilisateur
            if (choice === '1') {
                selectedWhatsappNumber = whatsappNumbers[0];
            } else if (choice === '2') {
                selectedWhatsappNumber = whatsappNumbers[1];
            } else {
                alert("Choix invalide. Veuillez réessayer en entrant 1 ou 2.");
                return; // Arrête l'exécution si le choix est invalide
            }
            
            const productName = button.getAttribute('data-product-name');
            const message = `Bonjour, je suis intéressé(e) par le produit "${productName}" et j'aimerais passer ma commande. Merci !`;
            const whatsappUrl = `https://wa.me/${selectedWhatsappNumber}?text=${encodeURIComponent(message)}`;

            window.open(whatsappUrl, '_blank');
        });
    });

    // Code pour l'animation du diaporama
    const sliderImages = document.querySelectorAll('.hero-slider img');
    let currentImageIndex = 0;

    function showNextImage() {
        // Enlève la classe 'active' de l'image actuelle
        sliderImages[currentImageIndex].classList.remove('active');

        // Incrémente l'index pour passer à l'image suivante
        currentImageIndex = (currentImageIndex + 1) % sliderImages.length;

        // Ajoute la classe 'active' à la nouvelle image
        sliderImages[currentImageIndex].classList.add('active');
    }

    // Assurez-vous qu'une image est active au chargement
    if (sliderImages.length > 0) {
        sliderImages[currentImageIndex].classList.add('active');
        // Affiche l'image suivante toutes les 5 secondes
        setInterval(showNextImage, 5000);
    }


    // --- Nouveau code pour le menu hamburger et les dropdowns mobiles ---
    const hamburgerIcon = document.querySelector('.hamburger-icon');
    const mobileMenu = document.querySelector('.mobile-menu');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle'); // Sélecteur pour les liens dropdown

    // Gère l'ouverture/fermeture du menu hamburger
    hamburgerIcon.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        hamburgerIcon.classList.toggle('open'); // Ajoute une classe pour l'animation du hamburger
    });

    // Gère l'ouverture/fermeture des dropdowns dans le menu mobile
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            // Empêche le comportement par défaut du lien (qui mènerait à #)
            e.preventDefault(); 
            // Cible le contenu du dropdown qui est le frère direct du lien cliqué
            const dropdownContent = toggle.nextElementSibling;
            if (dropdownContent && dropdownContent.classList.contains('dropdown-content')) {
                // Affiche ou masque le sous-menu
                dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
            }
        });
    });

    // Ferme le menu mobile si on clique en dehors (optionnel, mais bonne pratique)
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !hamburgerIcon.contains(e.target) && mobileMenu.classList.contains('open')) {
            mobileMenu.classList.remove('open');
            hamburgerIcon.classList.remove('open');
            // Ferme aussi tous les dropdowns ouverts si le menu est fermé
            dropdownToggles.forEach(toggle => {
                const dropdownContent = toggle.nextElementSibling;
                if (dropdownContent && dropdownContent.classList.contains('dropdown-content')) {
                    dropdownContent.style.display = 'none';
                }
            });
        }
    });

    // S'assurer que les dropdowns sont cachés par défaut sur mobile
    // et affichés normalement sur desktop
    function handleDropdowns() {
        if (window.innerWidth <= 768) {
            dropdownToggles.forEach(toggle => {
                const dropdownContent = toggle.nextElementSibling;
                if (dropdownContent) {
                    dropdownContent.style.display = 'none'; // Cache les dropdowns sur mobile par défaut
                }
            });
        } else {
            dropdownToggles.forEach(toggle => {
                const dropdownContent = toggle.nextElementSibling;
                if (dropdownContent) {
                    dropdownContent.style.display = ''; // Laisse le CSS gérer l'affichage sur desktop
                }
            });
            // Assurez-vous que le menu mobile est fermé sur desktop si redimensionné
            if (mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
                hamburgerIcon.classList.remove('open');
            }
        }
    }

    // Exécute la fonction au chargement et au redimensionnement
    handleDropdowns();
    window.addEventListener('resize', handleDropdowns);
});