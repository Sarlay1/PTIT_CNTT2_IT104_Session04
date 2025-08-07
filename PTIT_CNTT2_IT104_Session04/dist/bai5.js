"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function printInfo(staff) {
    console.log("Tên:", staff.name);
    console.log("Tuổi:", staff.age);
    console.log("Mã NV:", staff.id);
    console.log("Phòng:", staff.department);
}
let nhanVien = {
    name: "Do Tien Dat",
    age: 19,
    id: "0001",
    department: "Sinh vien"
};
printInfo(nhanVien);
