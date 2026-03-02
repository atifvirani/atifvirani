// Standard interactive logics for the Vintage Slam Book

document.addEventListener('DOMContentLoaded', () => {

    // Reveal hidden note on Memory 1 (Polaroid)
    const polaroidInteractionArea = document.getElementById('polaroid-interaction');
    if (polaroidInteractionArea) {
        polaroidInteractionArea.addEventListener('click', () => {
            const secretNote = document.getElementById('hidden-note');
            if (secretNote) {
                // Toggle the reveal class
                secretNote.classList.toggle('revealed');
            }
        });
    }

    // Cake Slide interaction on Final Page
    const cakeInteractionArea = document.getElementById('cake-interaction');
    if (cakeInteractionArea) {
        cakeInteractionArea.addEventListener('click', () => {
            const cakeSlice = document.getElementById('cake-slice');
            const cakeMessage = document.getElementById('cake-message');
            
            if (cakeSlice && cakeMessage) {
                cakeSlice.classList.add('open');
                cakeMessage.classList.add('revealed');
                
                // Disable further clicks after interaction triggers
                cakeInteractionArea.style.pointerEvents = 'none';
            }
        });
    }

});
