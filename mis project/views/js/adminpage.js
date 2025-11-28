

// const content = document.getElementById('content');
const profile=document.getElementById('profile_content')
const result=document.getElementById('result_content')
const showmarks=document.getElementById('showmarks_content')
const timetable=document.getElementById('timetable_content')
const notification=document.getElementById('notification_content')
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
    result.style.display="block"
 
  }

  async function showMarks() {
    let marks_table=document.getElementsByClassName("s_marks_table")[0];
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    showmarks.style.display="block"





  }

  function viewtimetable() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    timetable.style.display="block"
  }
  function notifications() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    notification.style.display="block"
  }