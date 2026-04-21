let editIndex = -1;

function getGrade(m) {
    if (m >= 90) return "A";
    else if (m >= 75) return "B";
    else if (m >= 50) return "C";
    else return "Fail";
}

function addStudent() {
    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;
    let attendance = document.getElementById("attendance").value;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    if (editIndex === -1) {
        students.push({id, name, marks, attendance});
    } else {
        students[editIndex] = {id, name, marks, attendance};
        editIndex = -1;
    }

    localStorage.setItem("students", JSON.stringify(students));
    display();
}

function display() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let table = document.getElementById("table");

    table.innerHTML = `
    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Marks</th>
        <th>Attendance</th>
        <th>Grade</th>
        <th>Action</th>
    </tr>`;

    let sum = 0, topper = null;

    students.forEach((s, i) => {
        sum += Number(s.marks);
        if (!topper || s.marks > topper.marks) topper = s;

        let row = table.insertRow();
        row.innerHTML = `
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.marks}</td>
            <td>${s.attendance || 0}%</td>
            <td>${getGrade(s.marks)}</td>
            <td>
                <button onclick="viewProfile(${i})">View</button>
                <button onclick="editStudent(${i})">Edit</button>
                <button onclick="deleteStudent(${i})">Delete</button>
            </td>
        `;
    });

    document.getElementById("total").innerText = students.length;
    document.getElementById("avg").innerText = students.length ? (sum/students.length).toFixed(2) : 0;
    document.getElementById("topper").innerText = topper ? topper.name : "-";
}

function deleteStudent(i) {
    let students = JSON.parse(localStorage.getItem("students"));
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    display();
}

function editStudent(i) {
    let s = JSON.parse(localStorage.getItem("students"))[i];
    document.getElementById("id").value = s.id;
    document.getElementById("name").value = s.name;
    document.getElementById("marks").value = s.marks;
    document.getElementById("attendance").value = s.attendance;
    editIndex = i;
}

function viewProfile(i) {
    localStorage.setItem("profileIndex", i);
    window.location.href = "profile.html";
}

function searchStudent() {
    let input = document.getElementById("search").value.toLowerCase();
    document.querySelectorAll("#table tr").forEach((row, i) => {
        if (i === 0) return;
        row.style.display = row.innerText.toLowerCase().includes(input) ? "" : "none";
    });
}

function sortStudents(type) {
    let students = JSON.parse(localStorage.getItem("students"));

    if (type === "name") students.sort((a,b)=>a.name.localeCompare(b.name));
    if (type === "marks") students.sort((a,b)=>b.marks-a.marks);

    localStorage.setItem("students", JSON.stringify(students));
    display();
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

window.onload = display;