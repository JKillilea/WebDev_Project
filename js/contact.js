const form = document.getElementById("contact-form");
console.log(form);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = ["#name", "#email", "#phone", "#message"];
    
    for (const field of fields) {
        const elem = form.querySelector(field);
        if (elem.value == "") {
            alert("You must fill out all fields.");
            return;
        }
    }

    form.submit();
});
