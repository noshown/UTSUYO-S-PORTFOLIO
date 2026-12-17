const hero = document.querySelector('.hero');



if(hero){

    const listImg = document.querySelectorAll('.hero img:not(#comingsoon)');
    const imgFinal = document.getElementById("comingsoon");
    let heroCycle = 0;
    const timing = 4000;
    let interval;
    let timeout;


    //function animation du hero of the home page

    function changeImg (){


        if (heroCycle < listImg.length - 1 ){

            listImg[heroCycle].classList.remove("visible");
            heroCycle++;
            listImg[heroCycle].classList.add("visible");
            

        } else{

            listImg[heroCycle].classList.remove("visible");
            heroCycle = 0;
            listImg[heroCycle].classList.add("visible");
            
        }
        
    }

    function lanceranime (){
        changeImg();
        interval = setInterval(changeImg ,timing);

    }
    
    timeout = setTimeout(lanceranime,2000);


    // Event handler  mouse down event on the  hero
    function heroMouseDown(){
    
        clearTimeout(timeout);
        clearInterval(interval);

        listImg[heroCycle].classList.remove("visible");
            
        imgFinal.classList.add("visible");


    }

    function heroMouseUp(){
    
        
        imgFinal.classList.remove("visible");
        listImg[heroCycle].classList.add("visible");
            
        clearInterval(interval);
        clearTimeout(timeout);

        interval = setInterval(changeImg ,timing);


    }

    hero.addEventListener('pointerdown', heroMouseDown);
    hero.addEventListener('pointerup', heroMouseUp);
    hero.addEventListener('pointerleave', heroMouseUp);
    hero.addEventListener('contextmenu', e=> {e.preventDefault()});

}



