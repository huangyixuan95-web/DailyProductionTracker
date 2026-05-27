let total = 0;

function addRecord() {

    const date = document.getElementById("date").value;
    const production = parseInt(document.getElementById("production").value);

    if (!date || isNaN(production)) {
        alert("請完整輸入資料");
        return;
    }

    const table = document.getElementById("recordTable");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${date}</td>
        <td>${production} 件</td>
    `;

    table.appendChild(row);

    total += production;

    document.getElementById("total").textContent = total + " 件";

    document.getElementById("production").value = "";
}
