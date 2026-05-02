function showMessage() {
    alert("Hello! Thanks for visiting my portfolio 🎀");
}

function sendData() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    fetch("https://portfolio-backend-vshq.onrender.com/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
    })
    .catch(err => {
        console.log(err);
        alert("Error sending message ❌");
    });
}