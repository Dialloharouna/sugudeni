document.addEventListener('DOMContentLoaded', () => {
    const carouselTrack = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const slides = Array.from(carouselTrack.children);
    const slideWidth = slides[0].getBoundingClientRect().width;

    let currentIndex = 0;

    // Met à jour la position des slides pour le défilement
    const setSlidePosition = (slide, index) => {
        slide.style.left = `${slideWidth * index}px`;
    };
    
    // Positionne toutes les images côte à côte
    slides.forEach(setSlidePosition);

    // Déplace le carrousel à une image spécifique
    const moveToSlide = (track, currentSlide) => {
        track.style.transform = `translateX(-${currentSlide.style.left})`;
    };

    // Événement pour le bouton "suivant"
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        if (currentIndex >= slides.length) {
            currentIndex = 0; // Revient au début
        }
        moveToSlide(carouselTrack, slides[currentIndex]);
    });

    // Événement pour le bouton "précédent"
    prevBtn.addEventListener('click', () => {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = slides.length - 1; // Passe à la fin
        }
        moveToSlide(carouselTrack, slides[currentIndex]);
    });

    // Optionnel: Défilement automatique
    setInterval(() => {
        nextBtn.click();
    }, 5000); // Change l'image toutes les 5 secondes
});