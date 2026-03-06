
    document.addEventListener('DOMContentLoaded', function() {
        const slider = document.querySelector('.slider');
        const container = document.querySelector('.slider__container');
        const items = document.querySelectorAll('.slider__item');
        const prevBtn = document.querySelector('.slider__btn--prev');
        const nextBtn = document.querySelector('.slider__btn--next');
        let currentIndex = 0;
        const itemCount = items.length;

        function updateSlider() {
            container.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            items.forEach((item, index) => {
                if (index === currentIndex) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }

        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % itemCount;
            updateSlider();
        });

        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + itemCount) % itemCount;
            updateSlider();
        });

        // Автопереключение (опционально)
        setInterval(function() {
            currentIndex = (currentIndex + 1) % itemCount;
            updateSlider();
        }, 5000);
    });
