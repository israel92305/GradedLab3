const btnAdd = document.getElementById("add")
const btnRemove = document.getElementById("remove")

let removedCounter = 0
//elements to display output
let removedItem = document.createElement("p")
let countDisplay = document.createElement("p")

//add into html
document.body.appendChild(removedItem)
document.body.appendChild(countDisplay)

btnAdd.addEventListener("click", function(){
    let task = document.getElementById("item").value
    let list = document.getElementById("list")
    let listItem = document.createElement("li")

    listItem.textContent = task
    list.appendChild(listItem)
    
    document.getElementById("item").value = ""

    // //even checker, if in even positiuon color is yellow
    // if(list.children.length % 2 === 0){
    //     listItem.style.backgroundColor = "yellow"
    // }else{
    //     listItem.style.backgroundColor = "white"
    // }

    updateColors()
})

btnRemove.addEventListener("click", function(){
    let task = document.getElementById("item").value
    let list = document.getElementById("list")
    let listItem = document.getElementsByTagName("li")


    for (let i = 0; i < listItem.length; i++){
        if(listItem[i].textContent.toLowerCase() === task.toLowerCase()){

            removedItem.textContent = listItem[i].textContent
            removedItem.style.color = "red"
            removedItem.style.fontWeight = "bold"

            list.removeChild(listItem[i])
            removedCounter++

            if(removedCounter === 1){
                countDisplay.textContent = `(${removedCounter}) item removed`
            }else if (removedCounter > 1){
                countDisplay.textContent = `(${removedCounter}) items removed`
            } countDisplay.style.color = "green"
            break;
        }
    }
    // if(list.children.length % 2 === 0){
    //     listItem.style.backgroundColor = "yellow"
    // }else{
    //     listItem.style.backgroundColor = "white"
    // }

    updateColors()

    document.getElementById("item").value = ""
})

//function to update the colors
function updateColors(){
    let item = document.getElementById("list")
    let listItem = document.getElementsByTagName("li")

    for (let i = 0; i< listItem.length; i++){
        if(i % 2 === 0){
            listItem[i].style.backgroundColor = "white"
        }else{
            listItem[i].style.backgroundColor = "yellow"
        }
    }
}