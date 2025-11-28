// const content = document.getElementById('content');
const profile=document.getElementById('profile_content')
const marks=document.getElementById('marks_content')
const result=document.getElementById('result_content')
const timetable=document.getElementById('timetable_content')
const notification=document.getElementById('notification_content')
const notification_table=document.getElementById('notification_table')
let contents=document.querySelectorAll(".inside_content")
function showProfile() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    profile.style.display="block"

  }

  function viewMarks() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    marks.style.display="block"
 
  }

  async function viewResult() {
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    result.style.display="block"

    let response=await fetch("/others/result")
    let data= await response.json()
    console.log(data.result)
    if(data.result){
      document.getElementsByClassName("resulttable")[0].style.display="block"
      document.getElementsByClassName("head")[0].style.display="none"
    }


  }

  function viewTimetable() {

    
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    timetable.style.display="block"

  }
  async function viewnotification() {
    try{
    document.getElementsByClassName("notification_count")[0].style.display="none"
    }
    catch{
      console.log("no new notification")
    }
    contents.forEach((elem)=>{
      elem.style.display="none"
    })
    notification.style.display="block"
    notification_table.innerHTML=""

    let response=await fetch("/notification")
    let data=await response.json()
    // console.log(data.length)
    notification_table.innerHTML+="<tr class='marks_heading'><th style='width:10%;'>S.no</th><th>Notifications</th></tr>"

    for(let i=data.n.length-1;i>=0;i--){
      // console.log("inside")
      notification_table.innerHTML+=`<tr><td>${i+1}</td><td>${data.n[i]}</td></tr>`
    }

  }