const fullMarks = document.getElementById("fullMarks");
const obtainedMarks = document.getElementById("obtainedMarks");
const calculate = document.getElementById("calculate");
const result = document.getElementById("result");

calculate.addEventListener("click", function() {
    let total = Number(fullMarks.value);
    let obtained  = Number(obtainedMarks.value);

    if (total <= 0 || obtained < 0  || obtained > total) {
        result.innerHTML = "Please enter a valid marks";
        return;
    }

    let percentage = (obtained / total) * 100;
    percentage = percentage.toFixed(2);

    result.innerHTML = "Your percentage is " + percentage + "%";
})
