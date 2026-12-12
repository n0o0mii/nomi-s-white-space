
const doorLink = document.querySelector('.retreat-link');

function onClickDoor(event) {
    // stuff will go here
    event.preventDefault();

    document.body.classList.add('fade-out');
    
    setTimeout(() => {
        window.location.href = doorLink.href
    }, 1000);
}

doorLink.addEventListener('click', onClickDoor);



