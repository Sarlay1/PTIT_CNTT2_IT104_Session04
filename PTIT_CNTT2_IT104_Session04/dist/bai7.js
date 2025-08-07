"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function xuLyDuLieu(input) {
    if (typeof input === "string") {
        let laSo = true;
        for (let i = 0; i < input.length; i++) {
            if (input[i] < '0' || input[i] > '9') {
                laSo = false;
                break;
            }
        }
        if (laSo) {
            let so = Number(input);
            console.log("Binh phuong:", so * so);
        }
        else {
            let demChuCai = 0;
            for (let i = 0; i < input.length; i++) {
                if ((input[i] >= 'a' && input[i] <= 'z') || (input[i] >= 'A' && input[i] <= 'Z')) {
                    demChuCai++;
                }
            }
            console.log(demChuCai + " ky tu chu cai");
        }
    }
    else if (typeof input === "number") {
        if (input < 2) {
            console.log("Khong phai so nguyen to");
            return;
        }
        let laNguyenTo = true;
        for (let i = 2; i < input; i++) {
            if (input % i === 0) {
                laNguyenTo = false;
                break;
            }
        }
        if (laNguyenTo) {
            console.log("La so nguyen to");
        }
        else {
            console.log("Khong phai so nguyen to");
        }
    }
    else if (typeof input === "boolean") {
        if (input) {
            console.log("xu ly");
        }
        else {
            console.log("ko xu ly");
        }
    }
}
