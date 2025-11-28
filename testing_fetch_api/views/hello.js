let s=document.getElementById("hello")

async function  show(){
    let response=await fetch('/hello')
    let data=await response.json()
    console.log(data)
    s.innerHTML=`${data.name}`
}
