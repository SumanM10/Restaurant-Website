// script.js - Flavors & Fires Restaurant

// ---- NAVBAR: add background when scrolled ----
window.addEventListener('scroll', function () {
    // back to top button
    var btn = document.getElementById('back-to-top');
    if (window.scrollY > 300) {
        btn.classList.add('show');
    } else {
        btn.classList.remove('show');
    }
});

// ---- HAMBURGER MENU ----
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
});

// close nav when a link is clicked
navLinks.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
    }
});

// ---- MENU FILTER ----
var filterBtns = document.querySelectorAll('.filter-btn');
var menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        // set active button
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var filter = btn.getAttribute('data-filter');
        var count = 0;

        menuCards.forEach(function (card) {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                count++;
            } else {
                card.style.display = 'none';
            }
        });

        document.getElementById('no-results').style.display = count === 0 ? 'block' : 'none';
    });
});

// ---- SET MIN DATE for reservation ----
var dateInput = document.getElementById('res-date');
var today = new Date();
var yyyy = today.getFullYear();
var mm = String(today.getMonth() + 1).padStart(2, '0');
var dd = String(today.getDate()).padStart(2, '0');
dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);

// ---- RESERVATION FORM VALIDATION ----
document.getElementById('reservation-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var name   = document.getElementById('res-name');
    var email  = document.getElementById('res-email');
    var phone  = document.getElementById('res-phone');
    var date   = document.getElementById('res-date');
    var time   = document.getElementById('res-time');
    var guests = document.getElementById('res-guests');

    var valid = true;

    // name check
    if (name.value.trim() === '') {
        document.getElementById('err-name').textContent = 'Please enter your name.';
        name.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-name').textContent = '';
        name.classList.remove('invalid');
    }

    // email check
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!emailOk) {
        document.getElementById('err-email').textContent = 'Please enter a valid email.';
        email.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-email').textContent = '';
        email.classList.remove('invalid');
    }

    // phone check (10 digit Indian number)
    var phoneOk = /^[6-9]\d{9}$/.test(phone.value.trim());
    if (!phoneOk) {
        document.getElementById('err-phone').textContent = 'Enter a valid 10-digit mobile number.';
        phone.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-phone').textContent = '';
        phone.classList.remove('invalid');
    }

    // date check
    if (date.value === '') {
        document.getElementById('err-date').textContent = 'Please select a date.';
        date.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-date').textContent = '';
        date.classList.remove('invalid');
    }

    // time check
    if (time.value === '') {
        document.getElementById('err-time').textContent = 'Please select a time.';
        time.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-time').textContent = '';
        time.classList.remove('invalid');
    }

    // guests check
    if (guests.value === '') {
        document.getElementById('err-guests').textContent = 'Please select number of guests.';
        guests.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-guests').textContent = '';
        guests.classList.remove('invalid');
    }

    if (valid) {
        document.getElementById('res-success').style.display = 'block';
        document.getElementById('reservation-form').reset();
        setTimeout(function () {
            document.getElementById('res-success').style.display = 'none';
        }, 5000);
    }
});

// ---- CONTACT FORM VALIDATION ----
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var name  = document.getElementById('con-name');
    var email = document.getElementById('con-email');
    var msg   = document.getElementById('con-msg');
    var valid = true;

    if (name.value.trim() === '') {
        document.getElementById('err-con-name').textContent = 'Please enter your name.';
        name.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-con-name').textContent = '';
        name.classList.remove('invalid');
    }

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!emailOk) {
        document.getElementById('err-con-email').textContent = 'Please enter a valid email.';
        email.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-con-email').textContent = '';
        email.classList.remove('invalid');
    }

    if (msg.value.trim().length < 10) {
        document.getElementById('err-con-msg').textContent = 'Message must be at least 10 characters.';
        msg.classList.add('invalid');
        valid = false;
    } else {
        document.getElementById('err-con-msg').textContent = '';
        msg.classList.remove('invalid');
    }

    if (valid) {
        document.getElementById('contact-success').style.display = 'block';
        document.getElementById('contact-form').reset();
        setTimeout(function () {
            document.getElementById('contact-success').style.display = 'none';
        }, 4000);
    }
});

// ---- SMOOTH SCROLL for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            var offset = document.getElementById('navbar').offsetHeight;
            window.scrollTo({
                top: target.offsetTop - offset,
                behavior: 'smooth'
            });
        }
    });
});