let students = [  
{ id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
{ id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }];
let list = document.getElementById("listInfo");
let count = 1;
const renderData = () => {
    students = JSON.parse(localStorage.getItem("listNew")) || students;
    list.innerHTML = '';
    students.forEach((s) => {
        let li = document.createElement("li");
        
        li.innerHTML = `
            ${count++}. ${s.name} (${s.age} tuổi - Lớp : ${s.class});
        `
        list.appendChild(li);
        localStorage.setItem("listNew",JSON.stringify(students));
    });
};
renderData();