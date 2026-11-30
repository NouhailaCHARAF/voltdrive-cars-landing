
var swiper = new Swiper('.mySwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    breakpoints: {
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
        },

        768: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
    }

});