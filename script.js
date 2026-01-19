function calculateEMI() {
    let loan = document.getElementById("loan").value;
    let rate = document.getElementById("rate").value;
    let time = document.getElementById("time").value;

    let monthlyRate = rate / (12 * 100);
    let months = time * 12;

    let emi = (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

    let totalPayment = emi * months;
    let totalInterest = totalPayment - loan;

    document.getElementById("emi").innerHTML =
        "Monthly EMI: ₹" + emi.toFixed(2);

    document.getElementById("total").innerHTML =
        "Total Payment: ₹" + totalPayment.toFixed(2);

    document.getElementById("interest").innerHTML =
        "Total Interest: ₹" + totalInterest.toFixed(2);
}
