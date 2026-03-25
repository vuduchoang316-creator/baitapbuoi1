let students = [  
{ id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
{ id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];

let list  = document.getElementById("container");
let count = 1;
let btn_add = document.getElementById("btn-add");
let btn_saved = document.getElementById("btn-edit");
let btn_enxit = document.getElementById("enxit");
let inputNameEl = document.getElementById("name");
let inputAgeEl = document.getElementById("age");
let inputClassEl = document.getElementById("class");
let index;
let idUpdate;
let div = document.getElementById("hidden");
const renderData = () => {
    students = JSON.parse(localStorage.getItem("students")) || students;
    students.forEach((s) => {
        let student = document.createElement("tr");
        student.innerHTML = `
                <td>${count ++}</td>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.class}</td>
                <td><button onclick = "editData(${s.id})">Sửa</button></td>
        `
        list.appendChild(student);
    });
};
renderData();
const editData = (id) => {
    index  = students.findIndex((s) => {
        return s.id === id;
    });
    inputAgeEl.value = students[index].age;
    inputClassEl.value = students[index].class;
    inputNameEl.value = students[index].name;
    div.classList.remove("hidden");
    btn_add.classList.add("hidden");

}
btn_saved.addEventListener("click", () => {
    students[index].age = inputAgeEl.value;
    students[index].class = inputClassEl.value.trim();
    students[index].name = inputNameEl.value.trim();
    localStorage.setItem("students",JSON.stringify(students));
    renderData();
    inputAgeEl.value = '';
    inputClassEl.value = '';
    inputNameEl.value = '';
    div.classList.add("hidden");
    btn_add.classList.remove("hidden");
});
btn_enxit.addEventListener("click" ,() => {
    renderData();
    inputAgeEl.value = '';
    inputClassEl.value = '';
    inputNameEl.value = '';
    div.classList.add("hidden");
    btn_add.classList.remove("hidden");
})