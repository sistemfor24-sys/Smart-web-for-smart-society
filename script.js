const reveals = document.querySelectorAll('.reveal');

function onScroll(){
    const height = window.innerHeight;
    reveals.forEach(el=>{
        if(el.getBoundingClientRect().top < height - 150){
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);
