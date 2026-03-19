function saveName() {

    let userName = document.getElementById("nameInput").value;

    if (userName === "") {

        return;

    }

    document.getElementById("welcomeBox").innerText =

        "Welcome, " + userName + ". Use the navigation buttons to explore the app.";

}

function showSupportInfo() {

    document.getElementById("supportInfo").innerText =

        "Student support includes learning support, wellbeing services and careers advice.";

}

function registerEvent() {

    let name = document.getElementById("fullName").value;

    let email = document.getElementById("email").value;

    let event = document.getElementById("eventSelect").value;

    if (name === "" || email === "" || event === "") {

        document.getElementById("confirmationMessage").innerText =

            "Please fill in all fields.";

        return;

    }

    document.getElementById("confirmationMessage").innerText =

        "Thank you, " + name + ". You are registered for the " + event + ".";

}

function sendMessage() {
   let name = document.getElementById("contactName").value;
   let email = document.getElementById("contactEmail").value;
   let message = document.getElementById("contactMessage").value;
   if (name === "" || email === "" || message === "") {
       document.getElementById("contactConfirmation").innerText =
           "Please complete all fields before sending your message.";
       return;
   }
   document.getElementById("contactConfirmation").innerText =
       "Thank you, " + name + ". Your message has been sent.";
}