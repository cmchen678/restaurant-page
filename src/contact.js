const content = document.querySelector("#content");
import background from "./images/contact-background.jpg";

export function createContactPage() {
    content.innerHTML = '';

    document.body.style.backgroundImage = `url(${background})`;

    const container = document.createElement('div');
    container.classList.add('contact-container');
    content.append(container);

    const title = document.createElement('h1');
    title.textContent = 'Contact Us';

    const email = document.createElement('p');
    email.textContent = 'Email: loremipsum@gmail.com';

    const number = document.createElement('p');
    number.textContent = 'Phone: (123) 123-1234'

    const address = document.createElement('p');
    address.textContent = '123, Fake Street, Fake City, 12345'

    container.append(title, email, number, address);
}