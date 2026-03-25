let students = [  
{ id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
{ id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];
let inputNameEl = document.getElementById("name");
let inputAgeEl = document.getElementById("age");
let inputClassEl = document.getElementById("class");
let listInfo = document.getElementById("listInfo");
let btn = document.getElementById("btn-add");
let count = 1;

const renderData = () => {
     students = JSON.parse(localStorage.getItem("lists")) || students;
     listInfo.innerHTML = '';
    students.forEach((s) => {
        let student = document.createElement("tr");
        student.innerHTML = `
                <td>${count ++}</td>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.class}</td>
                <td></td>
        ` 
        listInfo.appendChild(student);
    });
    localStorage.setItem("lists",JSON.stringify(students));
}
renderData();
btn.addEventListener("click", () => {
    let ob = {
        id: Date.now(),
        name : inputNameEl.value,
        age : inputAgeEl.value,
        class : inputClassEl.value
    }
    students.push(ob);
    localStorage.setItem("lists",JSON.stringify(students));
    renderData();
    inputAgeEl.value = '';
    inputClassEl.value = '';
    inputNameEl.value = '';
});
