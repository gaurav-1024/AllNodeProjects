let pre="student";
let form=document.getElementById("form")
function background(name){
    document.getElementById(`${pre}`).style.backgroundColor="transparent"
    form.action=`/${name}`
    pre=name
    document.getElementById(`${name}`).style.backgroundColor="#5151c8";
}