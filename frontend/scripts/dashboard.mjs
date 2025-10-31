import { checkAuthStatus } from './auth.mjs';
import {displaySideBar} from './utils.mjs';

const authUser = checkAuthStatus()

addEventListener('DOMContentLoaded', () => {
    const avatar = document.querySelector('.user-avatar');
    const dateInfo = document.getElementById('date-info');

    const date = new Date();
    const time = date
    dateInfo.innerHTML = `${time}` 
    if (authUser.result) {
        avatar.innerHTML = `
        <img src="${authUser.result.picture}" alt="${authUser.result.fullname}">
        `
    } else {
        avatar.innerHTML = `
        <i class="bi bi-person-circle"></i>
        `
    }
});

displaySideBar()