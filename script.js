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



