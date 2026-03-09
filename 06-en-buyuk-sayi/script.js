const sayilar = [];

for (let i = 0; i < 6; i++) {
  const sayi = Number(prompt("Bir sayı giriniz"));
  sayilar.push(sayi);
}

console.log("Girilen sayılar:", sayilar);


// 1. Yöntem → Math.max()

const enBuyuk1 = Math.max(...sayilar);
console.log("Math.max ile en büyük sayı:", enBuyuk1);


// 2. Yöntem → for döngüsü

let enBuyuk2 = sayilar[0];

for (let i = 1; i < sayilar.length; i++) {
  if (sayilar[i] > enBuyuk2) {
    enBuyuk2 = sayilar[i];
  }
}

console.log("For döngüsü ile en büyük sayı:", enBuyuk2);