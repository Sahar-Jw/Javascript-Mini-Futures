// ============================= Task 1  ============================
const darkLight = document.querySelector(".dark")
const moon = document.getElementById("moon")
const sun = document.getElementById("sun")
darkLight.style.color = `white`
darkLight.style.backgroundColor = `black`

moon.addEventListener("click" , () =>{
    moon.style.display = `none`
    sun.style.display = `block`
    darkLight.style.color = `white`
    darkLight.style.backgroundColor = `black`
})
sun.addEventListener("click" , () =>{
    sun.style.display = `none`
    moon.style.display = `block`
    darkLight.style.color = `black`
    darkLight.style.backgroundColor = `white`
})


// ============================= Task 2  ============================
const text = document.querySelector(".contain .text")
const black = document.querySelector(".black")
const green = document.querySelector(".green")
const magenta = document.querySelector(".magenta")
const purpol = document.querySelector(".purpol")

black.addEventListener("click" , () =>{
    text.style.color = `#000000`
})
green.addEventListener("click" , () =>{
    text.style.color = `#008260`
})
magenta.addEventListener("click" , () =>{
    text.style.color = `#81007F`
})
purpol.addEventListener("click" , () =>{
    text.style.color = `#5C61FB`
})



// ============================= Task 3  ============================
const textarea = document.querySelector("textarea")
const colorBox = document.querySelector("#color")

function clearValue() {
    textarea.value = ""
    textarea.style.color = `black`
    textarea.style.textAlign = `left`
    textarea.style.fontWeight = `normal`
    textarea.style.fontStyle = `normal`
    textarea.style.fontSize = `14px`
}
function plusFontSize() {
    if (textarea.value != "") {
        let currentSize = parseFloat(window.getComputedStyle(textarea).getPropertyValue('font-size'))
        currentSize += 1
        textarea.style.fontSize = `${currentSize}px`
    }
}
function minusFontSize() {
    if (textarea.value != "") {
        let currentSize = parseFloat(window.getComputedStyle(textarea).getPropertyValue('font-size'))
        currentSize -= 1
        if (currentSize < 8){
            currentSize = 8
        }
        textarea.style.fontSize = `${currentSize}px`
    }
}
function changFontWeight() {
    if (textarea.value != "") {
        textarea.classList.toggle("bold")
    }
}
function italicFont() {
    if (textarea.value != "") {
        textarea.classList.toggle("italic")
    }
}
function align(v) {
    if (textarea.value != "") {
        textarea.style.textAlign = `${v}`
    }
}
colorBox.addEventListener("input" , () => {
    if (textarea.value != "") {
    textarea.style.color = colorBox.value
    }
})

// ============================= Task 4  ============================
let items = document.querySelectorAll(".question");

for(let i=0;i<items.length;i++){
    items[i].addEventListener("click", () => {
    if(items[i].parentElement.classList.contains("active")){
        items[i].parentElement.classList.remove("active");
    } else {
        try {
            document.querySelector(".active").classList.remove("active");
        } catch(msg) {}
        items[i].parentElement.classList.add("active");
    }
    });
}


// ============================= Task 5 ============================
const img = document.querySelectorAll(".imgs img")
const imgShow = document.querySelector(".show")

imgShow.innerHTML = `<img src="${img[0].src}" width="300px" height="300px" alt="">`

for (let i = 0; i < img.length; i++) {
    img[i].addEventListener("click", () => {
        imgShow.innerHTML = `<img src="${img[i].src}" width="300px" height="300px" alt="">`
    })
}
