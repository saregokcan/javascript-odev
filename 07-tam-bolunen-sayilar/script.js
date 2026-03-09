const sayi = Number(prompt("Bir sayı giriniz"));

let adet = 0;

for (let i = 25; i <= 400; i++) {

  if (i % sayi === 0) {
    adet++;
  }

}

console.log("Tam bölünen sayı adedi:", adet);