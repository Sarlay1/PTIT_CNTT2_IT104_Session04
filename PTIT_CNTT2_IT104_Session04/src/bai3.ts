type Student = {
    name: string;
    age: number;
    email: string;
};
function gioiThieuSinhVien(sv: Student) {
    console.log(`Tên: ${sv.name}, Tuổi: ${sv.age}, Email: ${sv.email}.`);
}

let sinhVien: Student = {
    name: "Do Tien Dat",
    age: 19,
    email: "tiendat@example.com"
};
gioiThieuSinhVien(sinhVien);