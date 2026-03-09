const fiyatlar = [100, 250, 75, 30];

let toplam = 0;
let buyukUrunler = [];
let indirimliFiyatlar = [];

for (let i = 0; i < fiyatlar.length; i++) {

  toplam += fiyatlar[i];

  if (fiyatlar[i] > 200) {
    buyukUrunler.push(fiyatlar[i]);
  }

  indirimliFiyatlar.push(fiyatlar[i] * 0.9);

}

console.log("Toplam Tutar:", toplam);
console.log("200 TL'den büyük ürünler:", buyukUrunler);
console.log("İndirimli fiyatlar:", indirimliFiyatlar);