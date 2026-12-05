const spider = document.querySelector('.scroll-spider');

function updateSpiderPosition() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollProgress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

    const maxDrop = window.innerHeight * 0.6;
    const minDrop = 100;

    const spiderPosition = minDrop + scrollProgress * maxDrop;

    spider.style.setProperty('--spider-drop', `${spiderPosition}px`);
}

window.addEventListener('scroll', updateSpiderPosition, {
    passive: true
});

window.addEventListener('resize', updateSpiderPosition);

updateSpiderPosition();