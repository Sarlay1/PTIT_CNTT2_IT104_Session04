"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function gioiThieuSinhVien(sv) {
    console.log(`Tên: ${sv.name}, Tuổi: ${sv.age}, Email: ${sv.email}.`);
}
let sinhVien = {
    name: "Do Tien Dat",
    age: 19,
    email: "tiendat@example.com"
};
gioiThieuSinhVien(sinhVien);
