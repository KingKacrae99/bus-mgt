import { checkAuthStatus } from "./auth.mjs";

const date = new Date();
const year = date.getFullYear();
let user = checkAuthStatus();

async function updateNavBar(data) {
    const navBar = document.querySelector("nav");
    const authUser = document.querySelector(".user-auth")
    const userInfo = document.getElementById('user-info');
    if (!navBar && !authUser) return;
    
    if (data.loggedIn) {
        navBar.innerHTML += `
        <ul class="nav flex-row">
            <li><a href="index.html" class="nav-link">Dashboard</a></li>
            <li><a href="products.html" class="nav-link">Products</a></li>
            <li><a href="orders.html" class="nav-link">Orders</a></li>
            <li><a href="inventory.html" class="nav-link">Inventory</a></li>
            <li><a href="suppliers.html" class="nav-link">Suppliers</a></li>
        </ul>
        `
        authUser.innerHTML += `
            <li><a href="https://business-mgt-api.onrender.com/auth/logout" class="nav-link text-danger mb-5">Logout</a></li>
        `

        userInfo.innerHTML += `
            <img src="${data.result.picture}" alt="Avatar">
            <span id="">${data.result.fullName}</span>
        `
    } else {
        navBar.innerHTML += `
        <ul class="nav flex-row">
            <li><a href="index.html" class="nav-link">Home</a></li>
            <li><a href="#about" class="nav-link">About</a></li>
            <li><a href="#features" class="nav-link">Features</a></li>
            <li><a href="login.html" class="nav-link">Login</a></li>
        </ul>
        `
    }
}


function buildFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    footer.innerHTML = `
    <div class="row m-0 justify-content-sm-center ">
         <div class="col-lg-4 col-md-4 col-sm-10" id="logo">
            <img src="/assets/images/logo-remove-bg.png" loading="lazy" alt="company logo">
         </div>
         <div class="col-lg-4 col-md-4 col-sm-10 d-flex flex-row
            justify-content-center align-items-center gap-2" id="social-media">
            <img src="/assets/icons/icons8-facebook.svg" alt="facebook" width="44" height="44">
            <img src="/assets/icons/icons8-instagram.svg" alt="Instagram" width="44" height="44">
            <img src="/assets/icons/icons8-linkedin.svg" alt="LinkedIn" width="44" height="44">
            <img src="/assets/icons/icons8-x.svg" alt="X" width="44" height="44">
         </div>
         <div class="col-lg-4 col-md-4 col-sm-10 mt-4 p-4">
            <h3>office</h3>
            <p class="mb-0">phone: +2342370185459</p>
            <p>Address: 1-4 lagos street,katampe</p>
         </div>
    </div>
    <hr>
    <div class="text-center text-white p-2 mt-2">
       <p>&copy; ${year} Biliniv. All rights reserved. Created by <a href=""
       class="text-dark">King Kacrae</a></p>
    </div>
    <div
    `
}

updateNavBar(user)
buildFooter();