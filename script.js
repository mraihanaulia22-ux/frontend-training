const badge = document.querySelector('.badge');

let isAvailable = true;

badge.addEventListener('click', function () {
    isAvailable = !isAvailable;

    if(isAvailable) {
        badge.textContent = 'Open For Work';
        badge.classList.remove('badge-busy');
    } else {
        badge.textContent = 'Busy / In A Project';
        badge.classList.add('badge-busy');
    }
});