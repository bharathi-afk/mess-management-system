document.getElementById("messForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let student = document.getElementById("student").value;
    let meal = document.getElementById("meal").value;

    let row = `<tr><td>${student}</td><td>${meal}</td></tr>`;
    document.getElementById("records").innerHTML += row;

    document.getElementById("messForm").reset();
});
