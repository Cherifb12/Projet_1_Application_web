let sIndex = 0;
        
        function nextSlide(n) {
            sIndex = sIndex + n;
            displaySlide();
        }
        
        function displaySlide() {
            let i;
            let slides = document.getElementsByClassName("slides");

            if (sIndex >= slides.length) {
                sIndex = 0;
            }

            if (sIndex < 0) {
                sIndex = slides.length - 1
            }

            for (i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }

            slides[sIndex].style.display = "block";
        }
        
        



var animation = document.getElementById("animation");

animation.addEventListener("click", function() {
  animation.style.animationPlayState = "running";
});
/*
    let uname = document.getElementById("txtUsername");
    var uname_len = uname.value.length;
    if (uname_len == 0 || uname_len >= 6 || uname_len < 12) {
    alert ("- Le surnom doit contenir entre 6 et 12 caractères. \n");
   
    }
function phone_validation() {
    let tel = document.getElementById("phone");
    var tel_len = tel.value.length;
    if (tel_len = 10 ) {
    alert ("- Forme incorrecte du numéro de télephone. \n");
    }
    }*/
    
    function validateForm() { 
        let tel = document.getElementById("phone").value;
        let username = document.getElementById("txtUsername").value;
        let email= document.getElementById("email").value;
        var email_len=email.len;
        var tel_len= tel.len;
        var username_len= username.length;
        if (tel_len==0 || tel_len>10 || tel_len<10 || tel!="/^[0-9]+$/") {
                alert ("- Forme incorrecte pour le télephone. \n");
        }
        if (username_len==0 || username_len <6 || username_len >=12){
            alert ("- Username must be between 6 to 12 characters \n");
        }
        if (email!="@"){
            alert ("- Email incorrecte \n");
        }

    }
    
function deleteForm() {  
        let username = document.getElementById("txtUsername").value;
        var username_len= username.length;
        

        
    }

