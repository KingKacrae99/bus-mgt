/****************************************************************
 * Once in a while preloader 
 ****************************************************************/
const navMenuBtn = document.querySelector('.nav-menu');
const sideBar = document.querySelector('#nav-details');
const closeModal = document.getElementById('closeModal');


export default function firstVisit() {
    addEventListener('load', () => {
        const preLoader = document.querySelector(".first-preloader");
        const mainContent = document.querySelector(".main-content")
        const storeData = localStorage.getItem('hasVisited');
        if (storeData) {
            const visitData = JSON.parse(storeData);
            const eightHours = 3600000 * 8;
            const currentTime = Date.now()

            if (currentTime - visitData.time < eightHours) {
                mainContent.classList.add("show-content");
                preLoader.classList.remove("first-preloader");
            }
            return;
        }
        preLoader.classList.add("show")
        setTimeout(() => {
            preLoader.classList.remove("first-preloader");
            mainContent.classList.add("show-content");

            const newVisit = {
                hasVisited: true,
                time: Date.now()
            }
            localStorage.setItem('hasVisited', JSON.stringify(newVisit));
        }, 10000);
    })    
}

export function displaySideBar() {
    navMenuBtn.addEventListener('click', () => {
        sideBar.showModal()
        navMenuBtn.style.display = 'none';
    })
    closeModal.addEventListener('click', () => {
        sideBar.close();
        navMenuBtn.style.display='flex'
    })
}


