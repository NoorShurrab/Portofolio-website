let mostaqel = document.querySelector('.mostaqel');
let khamsat = document.querySelector('.khamsat');
let linkedin = document.querySelector('.linkedin');
let inputs = document.querySelector('input');
let form = document.querySelector('form');
let req_inputs = document.querySelectorAll('.required');


mostaqel.onclick = (e) => {
    window.open("https://mostaql.com/u/Noor_Shurrab7","blank")
}

khamsat.onclick = (e) => {
    window.open("https://khamsat.com/user/noor_shurrab7","blank")
}

linkedin.onclick = (e) => {
     window.open("https://www.linkedin.com/in/noor-shurrab-9610b2376", "blank")
}
//function focusFunc() {
//     let parent = this.parentNode;
//     parent.classList.add("foucs");
// }
// inputs.forEach(input => {
//     input.addEventListener("foucs", focusFunc);
    
// });

form.onsubmit = (e) => {
    req_inputs.forEach(el => {
       // console.log(el);
        if(el.value.length == 0){
            e.preventDefault();
            el.style.borderColor = 'red'
        } else {
            el.style.borderColor = '#a4a4a4'
        }
    })

}
req_inputs.forEach(el =>{
    el.onkeyup = () => {       
    if(el.value.length > 0){
        el.style.borderColor = '#a4a4a4'
    }
    else {
        el.style.borderColor = 'red'
    }
    }
  
})
