"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function checkValue(value) {
    if (typeof value === "string") {
        console.log(`Chuỗi "${value}" có độ dài là ${value.length}`);
    }
    else {
        const loai = value % 2 === 0 ? "chẵn" : "lẻ";
        console.log(`Số ${value} là số ${loai}`);
    }
}
