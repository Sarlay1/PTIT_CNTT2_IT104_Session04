type Staff = {
    name: string;
    age: number;
    id: string;
    department: string;
};

function printInfo(staff: Staff) {
    console.log("Tên:", staff.name);
    console.log("Tuổi:", staff.age);
    console.log("Mã NV:", staff.id);
    console.log("Phòng:", staff.department);
}

let nhanVien: Staff = {
    name: "Do Tien Dat",
    age: 19,
    id: "0001",
    department: "Sinh vien"
};

printInfo(nhanVien);
