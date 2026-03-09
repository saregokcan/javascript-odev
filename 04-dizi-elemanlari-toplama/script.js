const sayilar = [5, 10, 15, 20, 25];

let toplam = 0;

for (let i = 0; i < sayilar.length; i++) {
  toplam = toplam + sayilar[i];
}

console.log("Toplam:", toplam);