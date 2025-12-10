var TxtType = function (el, toRotate, period) {
    this.toRotate = toRotate;
    this.el = el;
    this.loopNum = 0;
    this.period = parseInt(period, 10) || 2000;
    this.txt = '';
    this.tick();
    this.isDeleting = false;
};

TxtType.prototype.tick = function () {
    var i = this.loopNum % this.toRotate.length;
    var fullTxt = this.toRotate[i];

    if (this.isDeleting) {
        this.txt = fullTxt.substring(0, this.txt.length - 1);
    } else {
        this.txt = fullTxt.substring(0, this.txt.length + 1);
    }

    this.el.innerHTML = '<span class="wrap">' + this.txt + '</span>';

    var that = this;
    var delta = 200 - Math.random() * 100;

    if (this.isDeleting) { delta /= 2; }

    if (!this.isDeleting && this.txt === fullTxt) {
        delta = this.period;
        this.isDeleting = true;
    } else if (this.isDeleting && this.txt === '') {
        this.isDeleting = false;
        this.loopNum++;
        delta = 500;
    }

    setTimeout(function () {
        that.tick();
    }, delta);
};

window.onload = function () {
    var elements = document.getElementsByClassName('typewrite');
    for (var i = 0; i < elements.length; i++) {
        var toRotate = elements[i].getAttribute('data-type');
        var period = elements[i].getAttribute('data-period');
        if (toRotate) {
            new TxtType(elements[i], JSON.parse(toRotate), period);
        }
    }
    // INJECT CSS
    var css = document.createElement("style");
    css.type = "text/css";
    css.innerHTML = ".typewrite > .wrap { border-right: 0.08em solid #fff}";
    document.body.appendChild(css);
};

// graphic swiper

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    loop:true,
    autoplay:true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        1024: {
            slidesPerView: 3,
            spaceBetween: 30
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 10
        },
        640: {
            slidesPerView: 1,
            spaceBetween: 10
        },
        320: {
            slidesPerView: 1,
            spaceBetween: 10
        }
    },

});

// second swiper
var swiper = new Swiper(".mySwiperTwo", {
    slidesPerView: 3,
    spaceBetween: 30,
    loop:true,
    autoplay:true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        1024: {
            slidesPerView: 3,
            spaceBetween: 30
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 10
        },
        640: {
            slidesPerView: 1,
            spaceBetween: 10
        },
        320: {
            slidesPerView: 1,
            spaceBetween: 10
        }
    },

});




// Add this JavaScript
document.addEventListener('DOMContentLoaded', function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillLine = entry.target.querySelector('.skill-line');
                if (skillLine) {
                    // Get original width from data attribute
                    const originalWidth = skillLine.dataset.width;
                    skillLine.style.width = originalWidth;
                }
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px'
    });

    // Observe all main-line elements
    document.querySelectorAll('.main-line').forEach(mainLine => {
        observer.observe(mainLine);

        // Store original width in data attribute
        const skillLine = mainLine.querySelector('.skill-line');
        if (skillLine) {
            const computedWidth = window.getComputedStyle(skillLine).width;
            skillLine.dataset.width = computedWidth;
            skillLine.style.width = '0'; // Reset to 0 initially
        }
    });
});




function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide button based on scroll position







    window.onscroll = function() {
        // Combined scroll handler for both button and progress bar
        
        // Get scroll position (cross-browser compatible)
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const btn = document.querySelector('.water-wave-btn');
        
        // Button visibility logic
        if (scrollTop > 20) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }

        // Progress bar logic
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = 0;

        if (scrollTop > 20) {
            // Calculate progress only after 20px scroll
            const effectiveScroll = scrollTop - 20;
            const effectiveHeight = totalHeight - 20;
            
            // Ensure we don't divide by zero
            if (effectiveHeight > 0) {
                scrolled = (effectiveScroll / effectiveHeight) * 100;
            } else {
                scrolled = 100;
            }
        }

        // Clamp values between 0-100
        scrolled = Math.max(0, Math.min(scrolled, 100));
        
        // Update progress bar
        document.getElementById("progressbar").style.height = scrolled + "%";
    };



// slide navbar

$(document).ready(function () {
    $("#faizan-slide").click(function () {
        $(".slide-nav").css("display", "block").animate({
            right: "100%"

        }, 400,);
    });

    $(".rep").click(function () {
        console.log("Close button clicked"); // For debugging
        $(".slide-nav").animate({
            right: "-100%"

        }, 400, function () {
            $(this).css("display", "none");
        });
    });
});




// ==========backand code form =========
// Initialize EmailJS (Replace with your public key)



// EmailJS Setup
(function() {
    emailjs.init('aon7xLB9vYSE49NZ4');
})();

document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Form Data
    const formData = {
        name: this.querySelector('input[placeholder="Your Name"]').value,
        phone: this.querySelector('input[placeholder="Phone Number"]').value,
        email: this.querySelector('input[placeholder="Your Email"]').value,
        subject: this.querySelector('input[placeholder="Subject"]').value,
        message: this.querySelector('textarea').value
    };

    const soundfaizan = document.getElementById('soundWasi');
    // Send Email to Yourself
    emailjs.send('service_m58kfup', 'template_t0vibgp', formData)
    .then(() => {
        // Auto-Reply to User
        emailjs.send('service_m58kfup', 'template_czyxzd2', {
            user_name: formData.name,
            user_email: formData.email,
            appointment_date: new Date().toLocaleDateString('hi-IN')
        });
        soundfaizan.play();  // Play the sound
        document.getElementById('demoOne').style.display = "block";
        this.reset();
    })
    .catch((error) => {
        document.getElementById('demo').style.display = "block";
        document.getElementById('demo').textContent = "त्रुटि: संदेश भेजने में असफल";
    });
});










// foorm

const faizan = document.getElementById('demo');

function band() {
    faizan = document.getElementById('demo').style.display = "none";

}

const faizann = document.getElementById('demoOne')
function bandd() {
    faizann = document.getElementById('demoOne').style.display = "none";


}






// Modified JavaScript
let lastScroll = 0;
const navbar = document.getElementById('sticky_nav');
const threshold = window.innerHeight * 0; // 80vh threshold

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > threshold) {
        if (currentScroll > lastScroll) {
            // Scroll down - hide navbar
            navbar.classList.add('hidden');
        } else {
            // Scroll up - show navbar
            navbar.classList.remove('hidden');
        }
    } else {
        // At top - always show navbar
        navbar.classList.remove('hidden');
    }
    
    lastScroll = currentScroll;
});