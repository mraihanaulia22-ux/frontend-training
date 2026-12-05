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

const fetchGithubData = async () => {
    try {
        const response = await fetch('https://api.github.com/users/mraihanaulia22-ux');

        if (!response.ok) {
            throw new Error('Gagal mengambil data dari Github');
        }

        const data = await response.json();

        const avatarImg = document.querySelector('#avatar');
        avatarImg.src = data.avatar_url;

        const bioText = document.querySelector('#github-bio');
        bioText.textContent = data.bio || 'Frontend & UI/UX Enthusiast';

        const repoCount = document.querySelector('#repo-count');
        repoCount.textContent = `Public Repo: ${data.public_repo || data.public_repo}`;
    
    } catch (error) {
        consol.error('Terjadi Kesalahan:', error);
        document.querySelector('#github-bio').textContent = 'Gagal memuat Profile Github.';
    };

    fetchGithubData();
    
}