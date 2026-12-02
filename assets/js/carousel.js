$(document).ready(function () {
    var owl = $('.our-work-section .owl-carousel');
    owl.owlCarousel({
        margin: 30,
        nav: true,
        loop: true,
        pagination: true,
        dots:true,
        autoplay:true,
        autoplayTimeout: 4500,
        autoplaySpeed: 700,
        smartSpeed: 700,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    })
})

$(document).ready(function () {
    var banners = $('.product-banners-carousel');
    if (banners.length) {
        banners.owlCarousel({
            items: 1,
            nav: false,
            dots: false,
            loop: true,
            autoplay: true,
            autoplayTimeout: 4500,
            autoplaySpeed: 700,
            smartSpeed: 700,
            autoplayHoverPause: true
        });
    }
});

$(document).ready(function () {
    var owl = $('.carousel-section .owl-carousel');
    owl.owlCarousel({
        margin: 30,
        nav: true,
        loop: true,
        pagination: true,
        dots:false,
        autoplay:false,
        autoplayTimeout: 4500,
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 1
            },
            992: {
                items: 1
            }
        }
    })
})

$(document).ready(function () {
    var whychoose = $('.whychoose-carousel');
    if (whychoose.length) {
        whychoose.owlCarousel({
            margin: 24,
            nav: true,
            dots: true,
            loop: true,
            center: true,
            autoplay: true,
            autoplayTimeout: 5000,
            responsive: {
                0: { items: 1 },
                576: { items: 2 },
                992: { items: 3 }
            }
        });
    }
});