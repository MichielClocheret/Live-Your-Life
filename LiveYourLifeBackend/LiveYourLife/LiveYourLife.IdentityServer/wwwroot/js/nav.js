var hamburger = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');
var closeMenu = document.getElementById('closeMenu');

if (hamburger && mobileMenu && closeMenu) {
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('show');
    });

    closeMenu.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('show');
    });
}
