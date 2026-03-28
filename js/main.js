const backgrounds = [
     'assets/211840.gif',
    'assets/wallpaper.avif',
    'assets/wallp2.jpeg',
    'assets/wallp3.jpg',
    'assets/wallp4.jpg',
    'assets/wallp4.gif',
    'assets/wallp6.gif'

]


const mudarBackground = document.getElementById('mudarBackground');

const mainElement = document.querySelector('main');

let currentBackgroundIndex = 0;

mudarBackground.addEventListener('click', () => {
    currentBackgroundIndex = (currentBackgroundIndex + 1) % backgrounds.length;
    mainElement.style.backgroundImage = `linear-gradient(
            99deg,
            rgba(0, 0, 0, 1) 22%,
            rgba(0, 0, 0, 0.9) 39%,
            rgba(0, 0, 0, 0.8) 47%,
            rgba(0, 0, 0, 0.6) 55%,
            rgba(0, 0, 0, 0.5) 63%,
            rgba(0, 0, 0, 0.4) 71%
        ),
        url('${backgrounds[currentBackgroundIndex]}')`;;

    mainElement.style.backgroundSize = "cover";
    mainElement.style.backgroundPosition = "center";
});