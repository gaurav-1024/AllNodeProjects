// const content = document.getElementById('content');
const profile=document.getElementById('profile_content')
const updatemarks=document.getElementById('marks_content')
const showmarks=document.getElementById('showmarks_content')
const timetable=document.getElementById('timetable_content')
let contents=document.querySelectorAll(".inside_content")
function showprofile() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    profile.style.display="block"

  }

  function updateMarks() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    updatemarks.style.display="block"
 
  }

  async function showMarks() {
    let marks_table=document.getElementsByClassName("s_marks_table")[0];
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    showmarks.style.display="block"

    let response= await fetch("/teacher/showmarks");
    let data1=await response.json()
    console.log(marks_table.innerHTML)
    data1.forEach((elem)=>{
      marks_table.innerHTML+=`<tr><td>${elem.name}</td><td>${elem.marks}</td></tr>`
    })
    console.log(marks_table.innerHTML)



  }

  function viewtimetable() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    timetable.style.display="block"
  }