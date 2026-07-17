const content = document.querySelector("#content");
import background from "./images/menu-background.jpg";
import ootoroImage from "./images/ootoro.jpg";
import chutoroImage from "./images/chutoro.jpg";
import uniImage from "./images/uni.jpg";

export function createMenu() {
    content.innerHTML = '';

    document.body.style.backgroundImage = `url(${background})`;

    const container = document.createElement('div');
    container.classList.add('menu-container');
    content.append(container);

    const title = document.createElement('h1');
    title.textContent = 'Menu';

    const items = document.createElement('div');
    items.classList.add('item-container');

    const ootoro = document.createElement('div');
    ootoro.classList.add('menu-item');
    const itemOneName = document.createElement('h2');
    itemOneName.textContent = 'Ootoro';
    ootoro.append(itemOneName);
    const itemOneImage = document.createElement('img');
    itemOneImage.src = ootoroImage;
    ootoro.append(itemOneImage);

    const chutoro = document.createElement('div');
    chutoro.classList.add('menu-item');
    const itemTwoName = document.createElement('h2');
    itemTwoName.textContent = 'Chutoro';
    chutoro.append(itemTwoName);
    const itemTwoImage = document.createElement('img');
    itemTwoImage.src = chutoroImage;
    chutoro.append(itemTwoImage);

    const uni = document.createElement('div');
    uni.classList.add('menu-item');
    const itemThreeName = document.createElement('h2');
    itemThreeName.textContent = 'Uni';
    uni.append(itemThreeName);
    const itemThreeImage = document.createElement('img');
    itemThreeImage.src = uniImage;
    uni.append(itemThreeImage);

    container.append(title, items);
    items.append(ootoro, chutoro, uni);
}