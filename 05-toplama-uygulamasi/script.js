const baslangic = Number(prompt("Başlangıç sayısını giriniz"));
const bitis = Number(prompt("Bitiş sayısını giriniz"));

let toplam = 0;

for (let i = baslangic; i <= bitis; i++) {
  toplam = toplam + i;
}

console.log("Toplam:", toplam);