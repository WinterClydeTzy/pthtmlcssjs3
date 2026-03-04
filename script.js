function displayResult(total, discount) {
    if (total === 0) {
        document.getElementById("result").innerHTML =
            "Please select at least one item.";
        return;
    }

    var finalTotal = total - discount;

    document.getElementById("result").innerHTML =
        "Original Total: ₱" + total.toFixed(2) + "<br>" +
        "Discount (12%): ₱" + discount.toFixed(2) + "<br>" +
        "<strong>Final Payable: ₱" + finalTotal.toFixed(2) + "</strong>";
}

/* ================= MAIN COURSE ================= */

function computeMain() {
    var sisig = Number(document.getElementById("sisig").value) * 395 || 0;
    var pusit = Number(document.getElementById("pusit").value) * 420 || 0;
    var pata = Number(document.getElementById("pata").value) * 750 || 0;

    var total = sisig + pusit + pata;
    var age = Number(document.getElementById("age").value) || 0;
    var discount = (age >= 60) ? total * 0.12 : 0;

    displayResult(total, discount);
}

/* ================= DRINKS ================= */

function computeDrinks() {
    var tea = Number(document.getElementById("tea").value) * 110 || 0;
    var coke = Number(document.getElementById("coke").value) * 90 || 0;
    var juice = Number(document.getElementById("juice").value) * 120 || 0;

    var total = tea + coke + juice;
    var age = Number(document.getElementById("age").value) || 0;
    var discount = (age >= 60) ? total * 0.12 : 0;

    displayResult(total, discount);
}

/* ================= DESSERT ================= */

function computeDessert() {
    var flan = Number(document.getElementById("flan").value) * 135 || 0;
    var halo = Number(document.getElementById("halo").value) * 165 || 0;
    var turon = Number(document.getElementById("turon").value) * 180 || 0;

    var total = flan + halo + turon;
    var age = Number(document.getElementById("age").value) || 0;
    var discount = (age >= 60) ? total * 0.12 : 0;

    displayResult(total, discount);
}