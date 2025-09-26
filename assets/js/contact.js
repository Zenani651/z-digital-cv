function sendmail(){
    let params ={
        name: document.getElementById("name").value,
        name: document.getElementById("email").value,
        name: document.getElementById("message").value,

    }

    emailjs.send ("service_m00u6av", "template_jb1murn",params).then(alert("Email Sent!!"))
}