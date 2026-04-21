function getGrade(m) {
    if (m >= 90) return "A";
    else if (m >= 75) return "B";
    else if (m >= 50) return "C";
    else return "Fail";
}

function getPerformance(m, a) {
    if (a < 50) return "Low Attendance ⚠️";
    if (m >= 85 && a >= 75) return "Excellent";
    if (m >= 70) return "Good";
    if (m >= 50) return "Average";
    return "Poor";
}

function loadProfile() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let role = localStorage.getItem("role");

    let student;

    if (role === "student") {
        let id = localStorage.getItem("studentId");
        student = students.find(s => s.id == id);
    } else {
        let index = localStorage.getItem("profileIndex");
        student = students[index];
    }

    document.getElementById("id").innerText = student.id;
    document.getElementById("name").innerText = student.name;
    document.getElementById("marks").innerText = student.marks;
    document.getElementById("attendance").innerText = student.attendance + "%";
    document.getElementById("grade").innerText = getGrade(student.marks);
    document.getElementById("performance").innerText =
        getPerformance(student.marks, student.attendance);

    new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: ["Marks", "Attendance"],
            datasets: [{
                label: "Performance",
                data: [student.marks, student.attendance]
            }]
        }
    });
}

function goBack() {
    window.location.href = "dashboard.html";
}

window.onload = loadProfile;