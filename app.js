function form(){
    document.getElementById("display").innertext="Congrulations";
}
function preview(){
     var fname=document.getElementById("fname").value;
    var lname =document.getElementById("lname").value;
    var date =document.getElementById("date").value;
    var cnic =document.getElementById("cnic").value;
    var contact =document.getElementById("contact").value;
    var password=document.getElementById("password").value;
    var email=document.getElementById("email").value;
    var error=document.getElementById("error")
    
    if(fname==""||lname==""||date==""||cnic==""||contact==""||password==""||email==""){
        alert("Firstly fill it")
        return;
    }
document.getElementById("fname").innerHTML=fname
document.getElementById("lname").innerHTML=lname
document.getElementById("date").innerHTML=date
document.getElementById("cnic").innerHTML=cnic
document.getElementById("contact").innerHTML=contact
document.getElementById("password").innerHTML=password
document.getElementById("email").innerHTML=email
document.getElementById("display").style.display="block"
}