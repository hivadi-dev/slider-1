const startBtn = document.querySelector('#start-btn')
const music = document.getElementById('_music')



// connect between two pages //
startBtn.addEventListener('click' , ()=>{
    window.location.href = 'index1.html'
})


// play music //
startBtn.addEventListener('click' , ()=>{
    localStorage.setItem('playMusic' , 'yes')
    window.location.href = 'index1.html'
})

window.addEventListener('load', () => {

    if (localStorage.getItem('playMusic') === 'yes') {
        const music = document.getElementById('_music');
        music.volume = 0.6;
        music.play();

        // یک بار پخش شد، مقدار رو پاک کن
        localStorage.removeItem('playMusic');
    }

});


