new Swiper(".mySwiper", {

    slidesPerView: 4,
    spaceBetween: 15,

    grid: {
        rows: 2,
        fill: "row",
    },

    loop: false,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },



    breakpoints: {

        0: {
            slidesPerView: 1,
            grid: {
                rows: 1
            }
        },

        576: {
            slidesPerView: 2,
            grid: {
                rows: 2
            }
        },

        768: {
            slidesPerView: 3,
            grid: {
                rows: 2
            }
        },

        1200: {
            slidesPerView: 4.5,
            grid: {
                rows: 2
            }
        }

    }

});