import "./style.css";
import { createHomePage } from "./homepage.js";
import { createMenu } from "./menu.js";
import { createContactPage } from "./contact.js";

createHomePage();

const homeBtn = document.querySelector('.home-btn');
homeBtn.addEventListener('click', () => {
    createHomePage();
})

const menuBtn = document.querySelector('.menu-btn');
menuBtn.addEventListener('click', () => {
    createMenu();
});

const contactBtn = document.querySelector('.contact-btn');
contactBtn.addEventListener('click', () => {
    createContactPage();
});