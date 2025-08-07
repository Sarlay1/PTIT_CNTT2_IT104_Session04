function checkValue(value: string | number) {
    if (typeof value === "string") {
        console.log(`Chuỗi "${value}" có độ dài là ${value.length}`);
    } else {
        const loai = value % 2 === 0 ? "chẵn" : "lẻ";
        console.log(`Số ${value} là số ${loai}`);
    }
}
