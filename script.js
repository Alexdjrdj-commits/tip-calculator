function calculateTip() {
    const bill=Number(document.getElementById("billAmount").value);
    const tip=Number(document.getElementById("tipPercentage").value);

    if (bill===0||tip===0) {
        document.getElementById("result").textContent="Please enter both numbers.";
        return;
    
    }

    const tipAmount=bill*tip/100;
    const totalAmount=bill+tipAmount;


    document.getElementById("result").textContent="Tip:"+ tipAmount.toFixed(2)+ " | Total: " +totalAmount.toFixed(2);
}