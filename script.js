const imgs = document.querySelectorAll('.image')
let index = 0

imgs.forEach((img) => {
    img.classList.add("hidden")
    imgs[0].classList.remove("hidden")
})

document.addEventListener("keydown", (e) => {
    if(e.key == "ArrowRight") {
        imgs[index].classList.add("hidden")
        if(index >= 5) {
            index = 0
        } else {
            index++
        }
        imgs[index].classList.remove("hidden")
    } else if(e.key == "ArrowLeft") {
        imgs[index].classList.add("hidden")
        if(index <= 0) {
            index = 5
        } else {
            index--
        }
        imgs[index].classList.remove("hidden")  
    }
})

// task 2

const boxes = document.getElementById('boxes')
const controls = document.getElementById('controls')
const input = document.getElementById('input')
const create = document.getElementById('create')
const del = document.getElementById('delete')

const createBoxes = ((amount) => {
    for(let i = 0; i < amount; i++) {
        boxes.insertAdjacentHTML("beforeend", `
            <div style="width: ${i * 10 + 30}px; height: ${i * 10 + 30}px; background-color: rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}); margin-top: 10px;"></div>
        `)
    }
})

const destroyBoxes = (() => {
    boxes.innerHTML = ``
})

create.addEventListener("click", () => {
    createBoxes(input.value)
})

del.addEventListener("click", () => {
    destroyBoxes()
})