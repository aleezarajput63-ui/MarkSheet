var userName=prompt("Enter your name:")
if(isNaN(userName) && userName !==""){
    var fatherName=prompt("Enter your fatherName:")
    if(isNaN(fatherName) && fatherName !==""){
     var surName=prompt("Enetr your surName:")
     if(isNaN(surName) && surName !==""){
    var Group=prompt("Enter your Group:")
    if(isNaN(Group) && Group !==""){
    var RollNo=+prompt("Enter your RollNo")
    if(!isNaN(RollNo) && RollNo !==""){
    var district=prompt("Enter your District:")
    if(isNaN(district) && district !==""){
    var urdu=+prompt("Enter your Urdu marks:")
    if(!isNaN(urdu) && urdu !==""){
    var eng=+prompt("Enter your English marks:")
    if(!isNaN(eng) && eng !==""){
    var isl=+prompt("Enter your Islamiyat marks:")
    if(!isNaN(isl) && isl !==""){
    var pak=+prompt("Enter your PakStudies marks:")
    if(!isNaN(pak) && pak !==""){
    var phy=+prompt("Enter your Physics marks:")
    if(!isNaN(phy) && phy !==""){
    var chem=+prompt("Enter your Chemistry marks:")
    if(!isNaN(chem) && chem !==""){
    var bio=+prompt("Enter your Biology marks:")
    if(!isNaN(bio) && bio !==""){
    var maths=+prompt("Enter your Maths marks:")
    if(!isNaN(maths) && maths !==""){
    var Total = urdu+eng+isl+pak+phy+chem+bio+maths
    var percentage = (Total/800)*100
    if(percentage >= 90 && percentage < 100){
        var grade = "Top";
    }else if(percentage >= 80 && percentage < 90){
        var grade ="A1";
    }else if(percentage >= 70 && percentage < 80){
        var grade = "A";
    }else if(percentage >= 60 && percentage < 70){
        var grade = "B";
    }else if(percentage >= 50 && percentage < 60){
        var grade = "C";
    }else if(percentage >= 40 && percentage < 50){
        var grade = "D";
    }else{
        var grade ="Fail"
    }
    document.writeln(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
     <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
</head>
<body>
    
    <center>
    <img src="mark.jpg" alt="Hyderabad Board Logo" width="150" height="120">
 <h3>BOARD OF INTERMEDIATE $ SECONDARY EDUCATION HYDERABAD SINDH</h3>
        <h3>MARKS CERTIFICATE</h3>
    </center>
    <br><br>
   <h6>NAME:${userName} </h6>
   <h6>FATHER'NAME: ${fatherName} </h6>
   <h6>SURNAME: ${surName} </h6>
   <h6>GROUP: ${Group} </h6>
   <h6>Roll no: ${RollNo} </h6>
   <h6>DISTRICT: ${district}  </h6>
   <table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">SUBJECT</th>
      <th scope="col">MAXIMUM MARKS</th>
      <th scope="col">OBTAINED MARKS</th>
       <th scope="col">REMARKS</th>
      
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>URDU</td>
      <td>100</td>
      <td> ${urdu} </td>
    </tr>

    <tr>
      <th scope="row">2</th>
      <td>ENGLISH</td>
      <td>100</td>
      <td> ${eng} </td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td>ISLAMIYAT</td>
      <td>100</td>
      <td> ${isl} </td>
    </tr>
     <tr>
      <th scope="row">4</th>
      <td>PAKISTAN STUDEIS</td>
      <td>100</td>
      <td> ${pak} </td>
    </tr>
     <tr>
      <th scope="row">5</th>
      <td>PHYSICS</td>
      <td>100</td>
      <td> ${phy} </td>
    </tr>
     <tr>
      <th scope="row">6</th>
      <td>CHEMISTRY</td>
      <td>100</td>
      <td> ${chem} </td>
    </tr>
     <tr>
      <th scope="row">7</th>
      <td>BIOLOGY</td>
      <td>100</td>
      <td> ${bio} </td>
    </tr>
     <tr>
      <th scope="row">7</th>
      <td>MATHEMATICS</td>
      <td>100</td>
      <td> ${maths} </td>
    </tr>
     <tr>
      <th scope="row"></th>
      <td></td>
      <td>Total:</td>
      <td> ${Total} </td>
    </tr>
     
  </tbody>
</table>
 <b><h6>Percentage: ${parseInt(percentage)}%</b></h6>
 <b><h6>Grade: ${grade}</b></h6>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.min.js" integrity="sha384-G/EV+4j2dNv+tEPo3++6LCgdCROaejBqfUeNjuKAiuXbjrxilcCdDz6ZAVfHWe1Y" crossorigin="anonymous"></script>
</body>
</html>

`)
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        aler("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
    }else{
        alert("Please enter your correct data:")
    }
     }else{
        alert("Please enter your correct data:")
     }
    }else{
        alert("Please enter your correct data:")
    }
}else{
    alert("Please enter your correct data:")
}