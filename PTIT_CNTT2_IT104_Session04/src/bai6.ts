type Product = {
    id: string;
    name: string;
    price: number;
    discount?: number;
    category: { id: string; name: string };
};

const listProduct: Product[] = [
    { id: "P001", name: "Áo sơ mi", price: 300000, discount: 0.2, category: { id: "C001", name: "Thời trang nam" } },
    { id: "P002", name: "Quần jean", price: 500000, category: { id: "C001", name: "Thời trang nam" } },
    { id: "P003", name: "Giày sneaker", price: 800000, discount: 0.1, category: { id: "C002", name: "Giày dép" } }
];

function getFinalPrice(p: Product) {
    return p.discount ? p.price * (1 - p.discount) : p.price;
}

function printProduct(p: Product) {
    console.log(`Tên: ${p.name}`);
    console.log(`Giá gốc: ${p.price} VND`);
    console.log(`Giá sau giảm: ${getFinalPrice(p)} VND`);
    console.log(`Danh mục: ${p.category.name}`);
    console.log("-----");
}

listProduct.forEach(printProduct);
