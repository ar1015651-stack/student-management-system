function loadStudents() {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    let s1 = document.getElementById("student1");
    let s2 = document.getElementById("student2");

    students.forEach((s, i) => {
        let option1 = new Option(s.name + " (" + s.marks + ")", i);
        let option2 = new Option(s.name + " (" + s.marks + ")", i);

        s1.add(option1);
        s2.add(option2);
    });
}

function compare() {
    let students = JSON.parse(localStorage.getItem("students"));

    let i1 = document.getElementById("student1").value;
    let i2 = document.getElementById("student2").value;

    let s1 = students[i1];
    let s2 = students[i2];

    new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: [s1.name, s2.name],
            datasets: [{
                label: "Marks Comparison",
                data: [s1.marks, s2.marks]
            }]
        }
    });
}

function goBack() {
    window.location.href = "dashboard.html";
}

window.onload = loadStudents;