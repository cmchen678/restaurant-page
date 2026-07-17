const content = document.querySelector("#content");
import background from "./images/sushi.jpg";

export function createHomePage() {
    content.innerHTML = '';

    document.body.style.backgroundImage = `url(${background})`;

    const container = document.createElement('div');
    container.classList.add('text-container');
    content.append(container);

    const title = document.createElement('h1');
    title.textContent = 'Creative Omakase Name';
    container.append(title);

    const para = document.createElement('p');
    para.textContent = 'Creative text describing how awesome and unique this Omakase sushi restaurant is, and how hard the chef works to provide a perfect dining experience for his customers.'
    container.append(para);
};