document.getElementById("appointmentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let doctor = document.getElementById("doctor").value;
    let time = document.getElementById("time").value;
    let problem = document.getElementById("problem").value;

    // Simple success message
    document.getElementById("successMsg").innerText =
        "Your appointment has been submitted successfully!";
    
    // Form reset
    this.reset();
});
