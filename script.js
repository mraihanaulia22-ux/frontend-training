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



const targets = [
    'Kuasai Fondasi HTML, CSS & Modern JS',
    'Slicing Figma ke React & Tailwind CSS',
    'Membangun Proyek Mobile dengan React Native / Expo',
    'Menguasai TypeScript & State Management (Bonus)'
];

const targetList = document.querySelector('#target-list');

targetList.innerHTML = targets.map(item => `<li>${item}</li>`).join(''); 