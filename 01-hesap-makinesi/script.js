const sayi1 = Number(prompt("Birinci sayıyı giriniz"));
const sayi2 = Number(prompt("İkinci sayıyı giriniz"));
const islem = prompt("Yapmak istediğiniz işlemi giriniz (+, -, *, /)");

let sonuc;

if (islem === "+") {
  sonuc = sayi1 + sayi2;
} 
else if (islem === "-") {
  sonuc = sayi1 - sayi2;
} 
else if (islem === "*") {
  sonuc = sayi1 * sayi2;
} 
else if (islem === "/") {
  sonuc = sayi1 / sayi2;
} 
else {
  console.log("Geçersiz işlem girdiniz.");
}

console.log("Sonuç:", sonuc);