<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Form</title>
    <link rel="stylesheet" href="asset/stylesheet.css">

<style>
  body{
    background-color: rgba(240, 248, 255, 0.884);
    height: 100%;
    padding: 100px;
}
#div1{
    margin: auto;
    width: 50vw;
    height: 95%;
    background-color:rgb(238, 232, 226);
    position: relative;
    box-shadow: 10px 10px 10px;
    border-radius: 18px;
}
#Form{
    margin: auto;
    background-color: rgb(238, 232, 226);
    height: 100%;
    width: 95%;
    margin-top: 15px;
}
label{
    font-size: 12px;
    font-weight:lighter;
    font-family:Arial, Helvetica, sans-serif;
}
form input{
    background-color: rgb(238, 232, 226); 
    height: 20px;
    border-radius: 5px;
    width: -10px;
}
form input:hover{
    box-shadow: rgb(61, 125, 245) 1px 1px 5px;
    border-color: rgb(61, 125, 245);
}
button:hover{
    background-color: rgb(3, 168, 11)
}
#Registration{
    font-size: 25px;
    font-weight: bolder;
    position: relative;
    top: 10px;
    right: -50%;
    left: 30%;
}
#Sname{
    font-size: 18px;
    font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
    font-weight: bold;
}
#Id{
    width: 120px;
}
button{
    position:absolute;
    bottom: 1%;
    float: right;
    right: 10px;    
    border-radius: 10px;
    width: 100px;
    height: 30px;
    background-color: rgb(46, 207, 54);
}
#ferror{
    font-size: 9px;
    visibility: hidden;
    color: red;
}
#lerror{
    font-size: 9px;
    visibility: hidden;
    color: red;
}
#merror{
    font-size: 9px;
    visibility: hidden;
}
#suffix{
    font-size: 9px;
    visibility: visible;
}
#cnumber{
    font-size: 9px;
    visibility: hidden;
    color: red;
}
#mail{
    font-size: 9px;
    visibility: hidden;
    color: red;
}
#bname{
    font-size: 9px;
    color: red;
    visibility: hidden;
}
#tname{
    font-size: 9px;
    visibility: hidden;
    color: red;
}
#IDname{
    font-size: 9px;
    visibility: hidden;
    color: red;
}
table{
    width: 100%;
}
#Suffix{
    width: 100px;
    border-radius: 5px;
    background-color:rgb(238, 232, 226) ;
}

</style>
</head>
<body>
    <div id="div1">
        <label id="Registration">Registration Form</label>
        <div>
            <form id="Form">
                <br>
                <label id="Sname" >Student Information</label><br><br>
                <table>
                    <tr>
                        <td><label for="fname">FirstName : <input type="text" id="fname" placeholder="firstname"></label><br><label id="ferror">hhhh</label></td>
                        <td><label for="Lname">LastName : <input type="text" id="Lname" placeholder="lastname"></label><br><label id="lerror">hfbdh</label></td>
                        <td><label for="Mname">Middle Initial : <input type="text" id="Mname" placeholder="(optional)" size="12"><br></label><label id="merror">hfbdh</label></td>
                    </tr>
                </table>
                <label for="Suffix">Suffix</label><br>
                <select name="Suffix" id="Suffix">
                    <option value="">--Select--</option>
                    <option value="Jr.">Jr.</option>
                    <option value="Sr.">Sr.</option>
                    <option value="I">I</option>
                    <option value="II">II</option>
                    <option value="III">III</option>
                </select><br>
                <label id="suffix">Optional</label><br><br>
                <label for="Cnumber">Contact number<br><input type="text" id="Cnumber" placeholder="pohne number" maxlength="11"><br><label id="cnumber">hfbdh</label><br></label><br>
                <label for="Mail">Mail<br> <input type="email" id="Mail" size="30" placeholder="email"><br></label><label id="mail">hfbdh</label><br>
                <table>
                    <tr>
                        <td><label for="batch">Batch  <br><input type="text" id="batch" size="15" placeholder="example: xx" maxlength="2"><br></label></label><label id="bname">hfbdh</label><br></td>
                        <td><label for="tech">Technology <br><input type="text" id="tech" placeholder="course" list="course"><br></label><label id="tname">hfbdh</label><br></td>
                        <td><label for="Id">ID number  <br><input type="text" id="Id" placeholder="xxxx-xx-xxx" maxlength="9"></label><br><label id="IDname">hfbdh</label><br></td>
                    </tr>
                </table> 
                <br>
                <br>
                <button>Register</button>
            </form>
        </div>    
    </div>
    <datalist id="course">
        <option value="Computer Engineering"></option>
        <option value="Mechanical Engineering"></option>
        <option value="Electrical Engineering"></option>
        <option value="Electronics Engineering"></option>
    </datalist>
    <script src="asset/script.js">
   document.addEventListener("DOMContentLoaded", function(){
    let firstname = document.getElementById("fname");
    let Ferror = document.getElementById("ferror"); 
    firstname.addEventListener("blur", function(){
        if(firstname.value == ''){
            Ferror.textContent = "plss fill up to field";
            Ferror.style.visibility = "visible";
        }else{
            Ferror.style.visibility = "hidden";
        }
    })
    firstname.addEventListener("focus", function(){
            Ferror.style.visibility = "hidden";   
    })
    let lastname = document.getElementById("Lname");
    let Lerror = document.getElementById("lerror"); 
    lastname.addEventListener("blur", function(){
        if(lastname.value == ''){
            Lerror.textContent = "plss fill up to field";
            Lerror.style.visibility = "visible";
        }else{
            Lerror.style.visibility = "hidden";
        }
    })
    lastname.addEventListener("focus", function(){
        Lerror.style.visibility = "hidden";
    })
    let Cnumber = document.getElementById("Cnumber");
    let cnumber = document.getElementById("cnumber"); 
    Cnumber.addEventListener("blur", function(){
        if(Cnumber.value == ''){
            cnumber.textContent = "plss fill up to field";
            cnumber.style.visibility = "visible";
        }else{
            cnumber.style.visibility = "hidden";
        }
    })
    Cnumber.addEventListener("focus", function(){
        cnumber.style.visibility = "hidden";
    })
    Cnumber.addEventListener("input", function() {
        let firstchar = Cnumber.value.charAt(0);
        let secondchar = Cnumber.value.charAt(1);
        let cnumber = document.getElementById("cnumber");
        if(/[^0-9]/.test(Cnumber.value)){
            cnumber.textContent = "Pls number Only!!"
            cnumber.style.visibility = "visible";
        } else if (firstchar !== '0') {
            cnumber.textContent = "First digit must be 0";
            cnumber.style.visibility = "visible";
        } else if (secondchar !== '9') {
            cnumber.textContent = "Second digit must be 9";
            cnumber.style.visibility = "visible";
        } else {
            cnumber.textContent = "";
            cnumber.style.visibility = "hidden";
            }
    });
    let Mail = document.getElementById("Mail");
    let mail = document.getElementById("mail"); 
    Mail.addEventListener("blur", function(){
        if(Mail.value == ''){ 
            mail.textContent = "plss fill up to field";
            mail.style.visibility = "visible";
        }else if(!Mail.value.includes("@")){
            mail.textContent = "include xxxxxxxxx@xxxxx.xxx";
            mail.style.visibility = "visible";
        }else{
            mail.style.visibility = "hidden";
        }
    })
    Mail.addEventListener("focus", function(){
        mail.style.visibility = "hidden";
    })
    let batch = document.getElementById("batch");
    let bname = document.getElementById("bname"); 
    let lastchar = batch.value.slice(-1);
    batch.addEventListener("blur", function(){
        if(batch.value == ''){
            bname.textContent = "plss fill up to field";
            bname.style.visibility = "visible";
        }else{
            if(isNaN(lastchar)){
                bname.textContent = "only number";
                bname.style.visibility = "visible";
            }else{
                bname.style.visibility = "hidden";
        }
        }
    })
    batch.addEventListener("focus", function(){
        bname.style.visibility = "hidden";
    })
    batch.addEventListener("input", function(){
        let lastchar = batch.value.slice(-1);
        let bname = document.getElementById("bname"); 
        if(isNaN(lastchar)){
            bname.textContent = "only number";
            bname.style.visibility = "visible";
        }else{
            bname.style.visibility = "hidden";
        }
    })
    let tech = document.getElementById("tech");
    let tname = document.getElementById("tname"); 
    tech.addEventListener("blur", function(){
        if(tech.value == ''){
            tname.textContent = "plss fill up to field";
            tname.style.visibility = "visible";
        }else{
            tname.style.visibility = "hidden";
        }
    })
    tech.addEventListener("focus", function(){
        tname.style.visibility = "hidden";
    })
    let Id = document.getElementById("Id");
    let IDname = document.getElementById("IDname"); 
    Id.addEventListener("blur", function(){
        if(Id.value == ''){
            IDname.textContent = "plss fill up to field";
            IDname.style.visibility = "visible";
        }else{
            IDname.style.visibility = "hidden";
        }
    })
    Id.addEventListener("focus", function(){
        IDname.style.visibility = "hidden";
    }) 
    Id.addEventListener("blur", function(){
        Id.value = Id.value.replace(/\D/g,'');
        if (Id.value.length === 9) {
        Id.value = 
            Id.value.substring(0, 4) + '-' +
            Id.value.substring(4, 6) + '-' +
            Id.value.substring(6);
        }
    })
})
</script>
</body>
</html>
