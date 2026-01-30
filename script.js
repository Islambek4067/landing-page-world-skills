const exit = document.querySelector('.exit')
const mbMenu = document.querySelector('.mb-menu')
const menuBtn = document.querySelector('.menu-btn')
const chevron = document.querySelectorAll('.chevron-inf')
const chevronText = document.querySelectorAll('.chevron-text')
const arrowBack = document.querySelector('.arrow-back')
const arrowForward = document.querySelector('.arrow-forward')
const slider = document.querySelector('.slider')
const sliderText = document.querySelector('.slider-text')
menuBtn.addEventListener('click', () => {
  mbMenu.classList.add('show')
})
exit.addEventListener('click', () => {
  mbMenu.classList.remove('show')
})


for(let i of chevron){
  i.addEventListener('click', ()=>{
    i.classList.toggle('rotate-180')
    chevronText.forEach((element , index)=>{
      if(i === chevron[index]){
        element.classList.toggle('show-text')
      }
    })
  })
}

const images = ['images/img_get_your_business.png' ,'images/second_image.png' , 'images/third_image.png']
const texts = [`Id urna, nisl, ut quam. Diam suspendisse fringilla quam arcu mattis
            est velit in. Nibh in purus sit convallis phasellus ut. At vel erat
            ultricies commodo. Neque suspendisse a habitasse commodo.`, `Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint animi
            doloremque perferendis? Voluptatibus nesciunt debitis, labore eius
            sequi eveniet ducimus.`,`Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto deleniti molestias recusandae veniam nobis alias odio voluptatem saepe quam id.`]
let index = 0;
arrowForward.addEventListener('click', ()=>{
  index++;
  if(index>=images.length){
    index=0;

  }
  slider.src = images[index]
  sliderText.innerText = texts[index]
  
})
arrowBack.addEventListener('click', ()=>{
  index--;
  if(index<0){
    index = images.length - 1;
  }
  slider.src = images[index]
  sliderText.innerText = texts[index]
})

