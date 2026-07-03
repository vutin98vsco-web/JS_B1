document.querySelector("button").onclick = function () {
  alert("Bạn vừa bấm đăng nhập");
};

console.log(1 + 1);
console.log("2");

console.error("Lỗi");
console.info("Thông tin");
console.warn("Cảnh báo");

let students = ["An", "Bình", "Cường", "Dung"];

console.table(students);
// console.log(age)
// biến trong js
// let ten_bien = giatri;
let age = 25;
// age : tên biến
// 25 giá trị
console.log(age); // 25
// nối chuỗi
console.log("age: " + age); // age: 25
// thay doi gia tri cua bien
age = 30; //
console.log("age sau khi thay doi: " + age); // 30

//const =  api_url

const soPi = 3.14; //

// soPi = 10;// const là hằng số , không được gán lại giá trị khác
console.log("hèdsfsd");

console.log(tuoi);
var tuoi = 10;
console.log(tuoi);

var tuoi = "hello";
console.log(tuoi);
// Quy tắc đặt tên biến
// không bắt đầu bằng số,
// bắt đầu bằng chữ , _, $
// không có khoảng trắng,
// không chứa kí tự đặc biệt
// không phải là từ khoá
// từ khoá : vd: let, var, const, console, Math, ....

// quy ước
let a1 = 170000; // so tien phat
// có ý nghĩa, ngắn gọn
// camelCase
// PascalCase
//  studentName =
// biến không đặt trungf tên

//  cho nhập vào tên và log ra tên người đó
// let ten = prompt()
// console.log("Xin chào : " + ten)
// let ngheNghiep = prompt("Bạn làm nghề gì : ")
// console.log("Nghề : " + ngheNghiep)

// // yêu cầu nhập cạnh hình vuông -> tính diênn tích
// let canh = prompt("cạnh: ")
// console.log("diện tích hình vuông: " + canh*canh)
// + , - , * , /
console.log("========= Toán tử số học =========");
let a = 10;
let b = 20;

let tong = a + b;
let hieu = a - b;
let tich = a * b;
let thuong = a / b;
let mod = a % b; // phép chia lấy dư. EX 7 % 3 = 1
console.log("a + b = ", a + b);
console.log("a - b = ", hieu);
console.log("a * b = " + tich);
console.log("a / b = " + thuong);
console.log("a % b = " + mod);

console.log("====== Ép Kiểu ======");

// let so1 = prompt("Nhập số thứ nhất: ")
// let so2  = prompt("Nhập số thứ hai: ")
// console.log(so1 + so2) // nối chuỗi "10" + "20" = "1020"
// console.log(Number(so1) + Number(so2)) // 10 + 20 = 30

// Number(prompt("Nhập số thứ nhất: ")) // nhập liệu xong chuyển về số
//parseInt -> dưa về số nguyên
console.log(parseInt("123")); // 123 - màu xanh
console.log(parseInt("123abc")); // 123 - màu xanh
console.log(parseInt("19.6")); // 19
console.log(parseFloat("19.6")); //19.6
console.log(Number("19.6")); //sẽ đưa về số chính xác

console.log(Number("100")); //100
console.log(Number("100abc")); // NaN: not a number
console.log(parseInt("100abc")); // 100

// chuỗi : string,
// số : Number  40 , 4.8, 15000000
// boolean : true, false
// undefined: không xác định,
// null: hiện tại KHÔNG có giá trị

//  typeof : kiểm tra kiểu dữ liệu
console.log(typeof 123); // number
let bien1 = "hello";
console.log(typeof bien1); // string
console.log(typeof "hello"); // string
console.log(typeof "123"); // string
console.log(typeof true); // boolean
console.log(typeof 19.8); // number
console.log(typeof undefined); //undefined
console.log(typeof null); // object là lỗi của JS , nghiên cứu sau

//  Nối chuỗi
// + :
//  ` ` : template string
let hoTen = "Nguyễn Văn A";
let tuoi1 = 25;
let ngheNghiep = "Lập trình viên";
console.log(
  "Họ tên: " + hoTen + ", Tuổi: " + tuoi1 + ", Nghề nghiệp: " + ngheNghiep,
);

console.log(`Họ tên: ${hoTen} , Tuổi: ${tuoi1}, Nghề nghiệp: ${ngheNghiep}`);

// MATH

console.log(Math.PI);

console.log(Math.floor(9.9)); // làm tròn xuống -> 9
console.log(Math.ceil(9.1)); // làm tròn lên -> 10
console.log(Math.round(9.5)); // làm tròn bình thường .5 -> 10
console.log(Math.round(9.4)); // làm tròn bình thường .4 -> 9

console.log(Math.floor(Math.random() * 10)); // random từ 0 -> 9
//Math.random() ra kết quả từ 0 -> ~1
// Math.random() * 10 ra kết quả từ 0 -> 9.9999999
//  0-> 9

console.log("====== Toán Tử Gán =======");
// +=, -=, *=, /=, %=, =
let x = 8;
x += 2; // x = x + 2 =>  8 + 2 = 10
console.log("👉 x", x);
x -= 3; // x = x - 3 =>  10 - 3 = 7
console.log("👉 x", x);
x *= 4; // x = x * 4 => 7 * 4  = 28
console.log("👉 x", x);
x /= 2; // x = x / 2 => 28 / 2  = 14
console.log("👉 x", x);
x %= 3; // x = x % 3 => 14 % 3 = 2
console.log("👉 x", x);

console.log("====== Toán Tử Tăng Giảm =======");
// ++, --
let y = 5;
let z = 10;

// Hậu tố: y++ , y--
// tăng sau : dùng trước rồi mới tăng/giảm
// Tiền tố: ++y, --y
// tăng trước : tăng/giảm trước rồi mới dùng

console.log("👉 y", y); //
console.log("👉 y++", y++); // y vẫn đang là cũ  5,
console.log("👉 y", y); //  6

console.log("👉 y--", y--); // y vẫn đang là cũ 6
console.log("👉 y", y); //  5

console.log("👉 z", z); // 10
console.log("👉 ++z", ++z); //11
console.log("👉 --z", --z); //10

let m = 10, n = 20;
n = m++ *2 -n-- + --m;
console.log(n)


// tạo biến và kiểm tra xem giá trị nhận
//let a2 = 10;
//let b2 = 20;
//b2 = a2++ & 2 - b2-- + --a2; // 10 & 2 - 20 + 10 = 0 => b2=0, a2=10


// tạo biến và kiểm tra xem giá trị nhận được
//let az = 5
//let bz = 10
//let cz = 15
//let dz = 20
//cz = az++ + bz-- - --cz + ++dz;// đáp án?
// 5 + 10 - 14 + 21 = 22 => cz= 22, az=6, bz=9, dz=21
//az = bz + 10 - cz-- + dz++;// đáp án?
// 10 + 10 - 14 + 21 = 27 => az= 27, bz=9, cz=14, dz=21
// let TONG = az++ + bz-- - --cz + ++dz; // 5 + 10 - 14 + 21 = 22 => TONG= 22, az=6, bz=9, cz=14, dz=21


// tạo biến và kiểm tra xem giá trị nhận được
//let a4 = 3;
//let b4 = 1;
//a4 -= b4; // a4 = a4 - b4 => 3 - 1 = 2
//b4 = --b4 + --a4; // b4 = 0 + 1 = 1

// câu 3: tìm đáp án cho biến a5,b5 và c5
//let a5 = 5;
//let b5 = 6;
//a5 = b5++ + 3; // a5 = 6 + 3 = 9, b5 = 7
//b5 = --b5 + ++a5; // b5 = 6 + 10 = 16, a5 = 10
//c5 = 2 * a5 + ++b5; // c5 = 2 * 10 + 17 = 37, a5 = 10, b5 = 17
//b5 = 2 * ++c5 - ++a5;   // b5 = 2 * 38 - 11 = 65, c5 = 38, a5 = 11
//console.log("👉 a5", a5);
//console.log("👉 b5", b5);
//console.log("👉 c5", c5);


// tính lương

// input : số ngày làm việc, lương 1 ngày
let soNgayLamViec = Number(prompt("Nhập số ngày làm việc: "));15
let luongMotNgay = 1000000;

// process: lương = số ngày * lương 1 ngày
let luongThang = soNgayLamViec * luongMotNgay;

/// output: lương tháng
console.log("Lương tháng: " + luongThang);

// bài tập tính điểm trung bình
// input: điểm 5 môn học
let diem1 = Number(prompt("Nhập điểm môn 1: "));
let diem2 = Number(prompt("Nhập điểm môn 2: "));
let diem3 = Number(prompt("Nhập điểm môn 3: "));
let diem4 = Number(prompt("Nhập điểm môn 4: "));
let diem5 = Number(prompt("Nhập điểm môn 5: "));
// process: điểm trung bình = (điểm 1 + điểm 2 + điểm 3 + điểm 4 + điểm 5) / 5
let diemTrungBinh = (diem1 + diem2 + diem3 + diem4 + diem5) / 5

//output: điểm trung bình
console.log("Điểm trung bình: " + diemTrungBinh)


// bài tập quy đổi tiền tệ
// input: giá USD hiện nay đang có, số lượng USD cần quy đổi bằng prompt
let giaUSD = 24000;
let soLuongUSD = Number(prompt("Nhập số lượng USD cần quy đổi: ")); // Ví dụ: 1000 USD
// process: số tiền VNĐ = số lượng USD * giá USD hiện nay
let soTienVNĐ = soLuongUSD * giaUSD;

// output: số tiền VNĐ
console.log("Số tiền VNĐ: " + soTienVNĐ);

// Bài tập tính chu vi và diện tích hình chữ nhật
// input: chiều dài, chiều rộng
let chieuDai = Number(prompt("Nhập chiều dài: "));
let chieuRong = Number(prompt("Nhập chiều rộng: "));
// process: chu vi = (chiều dài + chiều rộng) * 2 và diện tích = chiều dài * chiều rộng
let chuVi = (chieuDai + chieuRong) * 2;
let dienTich = chieuDai * chieuRong;
// output: chu vi và diện tích
console.log("Chu vi hình chữ nhật: " + chuVi);
console.log("Diện tích hình chữ nhật: " + dienTich);
