document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const modalOpenBtn = document.getElementById('open-cart');
    const modalCloseBtn = document.getElementById("modal-close");
    const navbar = document.getElementById("navbar");
    const navlinks = document.getElementsByClassName("nav-link");
    const carNextButton = document.getElementById("car-btn-next");
    const carPrevButton = document.getElementById("car-btn-prev");
    const slides = document.getElementsByClassName("car-slide");
    let carIdx = 0;

    const sections = document.getElementsByClassName("highlightable");
    const highlightableLinks = document.getElementsByClassName("highlightable-link");

    modalOpenBtn.addEventListener('click', () => {
        modal.classList.remove('is-hidden');
    });

    modalCloseBtn.addEventListener("click", () => {
        modal.classList.add('is-hidden');
    })

    window.onscroll = () => {
        if (pageYOffset > 100) {
            navbar.style.height = "3rem";
            Array.from(navlinks).forEach(a => {
                a.style.fontSize = "1rem";
            });
            
        } else {
            navbar.style.height = "4rem";
            Array.from(navlinks).forEach(a => {
                a.style.fontSize = "1.5rem";
            });
        }

        console.log(`pageYOffset: ${pageYOffset} | bottom: ${pageYOffset + innerHeight}`);
        const pageTop = pageYOffset;
        const pageBottom = pageTop + innerHeight;
        let maxElementPercentage = 0;
        let maxElementId = "";
        Array.from(sections).forEach(a => {
            const elementCoordinates = a.getBoundingClientRect();
            const elementTop = elementCoordinates.top + window.scrollY;
            const elementBottom = elementCoordinates.bottom + window.scrollY;
            const elementHeight = elementCoordinates.height;
            
            if (pageBottom > elementTop && pageTop < elementBottom) {
                const visiblePx = Math.max(0, Math.min(pageBottom, elementBottom) - Math.max(pageTop, elementTop));
                const fraction = elementHeight > 0 ? Math.min(1, Math.max(0, visiblePx / elementHeight)) : 0;
                if (fraction > maxElementPercentage) {
                    maxElementId = a.id;
                    maxElementPercentage = fraction;
                    console.log(`max updated to: ${maxElementId}`)
                }
            } 
        })

        Array.from(sections).forEach(a => {
            if (a.id == maxElementId) {
                Array.from(highlightableLinks).forEach(b => {
                    if (b.classList.contains(`${a.id}-class`) && b.classList.contains("inactive")) {
                        b.classList.add("active");
                        b.classList.remove("inactive");
                    }
                })
            } else if (a.id != maxElementId){
                Array.from(highlightableLinks).forEach(b => {
                    if (b.classList.contains(`${a.id}-class`) && b.classList.contains("active")) {
                        b.classList.add("inactive");
                        b.classList.remove("active");
                    }
                })
            }
        })
    }

    function displayCorrectImage() {
        for (let i = 0; i < slides.length; i++) {
            if (i == carIdx) {
                slides[i].classList.remove('is-hidden');
            } else {
                slides[i].classList.add('is-hidden');
            }
        }
    }

    carNextButton.addEventListener("click", () => {
        carIdx = (carIdx != 2 ? carIdx + 1 : 0);
        console.log(carIdx);
        displayCorrectImage();
    })

    carPrevButton.addEventListener("click", () => {
        carIdx = (carIdx != 0 ? carIdx - 1 : 2);
        console.log(carIdx);
        displayCorrectImage();
    })

});