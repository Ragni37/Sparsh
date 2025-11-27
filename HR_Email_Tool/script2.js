function previewEmail() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const position = document.getElementById("position").value;
    const status = document.querySelector("input[name='status']:checked")?.value;

    if (!name || !email || !position || !status) {
        alert("Please fill all the fields.");
        return;
    }

    let template = "";

    if (status === "selected") {
        template = `
Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
`;
    } else {
        template = `
Dear ${name},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
`;
    }

    document.getElementById("emailPreview").textContent = template;
    document.getElementById("previewBox").classList.remove("hidden");
}

function sendEmail() {
    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        position: document.getElementById("position").value,
        status: document.querySelector("input[name='status']:checked").value,
        message: document.getElementById("emailPreview").textContent
    };

    fetch("/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {
        document.getElementById("message").innerText = response.message;
    });
}
