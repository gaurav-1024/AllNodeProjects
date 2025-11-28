let u_marks=document.getElementById("update_marks_block")
let s_marks_btn=document.getElementById("s_marks")
let s_marks=document.getElementById("show_marks_block")
let profile=document.getElementById("teachers_profile")
let table=document.getElementById("marks_table")
async function  show_marks(){
    u_marks.style.display="none"
    profile.style.display="none"
    s_marks.style.display="flex"

    // sending a fetch request to show marks 
    let response=await fetch("/get-marks")
    // s_marks_btn.disabled=true
    let data=await response.json()
    console.log(data)
    console.log(table)
    data.forEach((elem)=>{
        table.insertAdjacentHTML('beforeend',`<tr><td>${elem.name}</td><td>${elem.marks}</td></tr>`)
    })

}
function update_marks(){
    u_marks.style.display="flex"
    profile.style.display="none"
    s_marks.style.display="none"
    s_marks_btn.disabled=false
    
}

