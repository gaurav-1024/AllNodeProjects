
let form =document.getElementById("form")

function select(role){
    document.querySelectorAll(".role-options").forEach((elem)=>{
        elem.classList.remove('active')
    })

    document.getElementsByClassName(role)[0].classList.add("active")
    form.action=`/${role}`
}