let sliderWrap = document.querySelector('.slider-wrap');
let slider = sliderWrap.querySelector('.slider');
let slides = sliderWrap.querySelectorAll('.slider-item');
slider.style.transform = 'translateX(0)';
let xStart, xEnd = 0;
let sliderWidth = sliderWrap.offsetWidth;


function svipeStart(evet){
    console.log('Клик');
    xStart = evet.clientX;
    console.log(xStart);
};

function svipeEnd(evet){
    console.log('Клак');
    xEnd = evet.clientX;
    console.log(xEnd);
    if (Math.abs(xEnd - xStart) > 0.6 * sliderWidth) {
        let transform = slider.style.transform;
        console.log(transform);
        console.log(transform.match(/\d+/)[0]);
        let position = Number(transform.match(/-?\d+/)[0]);
        console.log(position);
        if ((xEnd-xStart>0)&(position<0)){
            position = position+sliderWidth;
        }
        if ((xEnd-xStart<0)&(position>-sliderWidth*(slides.length-1))){
            position = position-sliderWidth;
        }
        transform = transform.replace((/-?\d+/), position);
        console.log(transform);
        slider.style.transform = transform;            
    }
}

sliderWrap.addEventListener('pointerdown', function(event){svipeStart(event)});

sliderWrap.addEventListener('pointerup', function(event){svipeEnd(event)});

// sliderWrap.addEventListener('touchstart', function(event){svipeStart(event)})

// sliderWrap.addEventListener('touchend', function(event){svipeEnd(event)});
