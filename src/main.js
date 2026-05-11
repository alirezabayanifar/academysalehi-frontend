import './style.css';
import 'flowbite';

// import Swiper JS
import Swiper from 'swiper/bundle';

// import Swiper styles
import 'swiper/css/bundle';

const swiper = new Swiper('.swiper', {
  loop: true,
//   simulateTouch: false,
  effect: "slide",
  navigation: {
    nextEl: '.next-btn',
    prevEl: '.prev-btn',
  },
  pagination: {
    el: '.pagination',
    clickable: true,
  },
  autoplay: {
    delay: 6000,
  }
});

const swiper2 = new Swiper('.swiper2', {
  loop: true,
  slidesPerView: 4,
  spaceBetween: 40,
  navigation: {
    nextEl: ".swiper-next",
    prevEl: ".swiper-prev"
  },
  // autoplay: {
  //   delay: 6000,
  // },
   breakpoints: {
    0: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
    1280: {
      slidesPerView: 4,
    }
  }
});


const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('bg-white', 'shadow-md');
  } else {
    navbar.classList.remove('bg-white', 'shadow-md');
  }
});
