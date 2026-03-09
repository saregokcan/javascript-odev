const not1 = Number(prompt("1. sınav notunu giriniz"));
const not2 = Number(prompt("2. sınav notunu giriniz"));
const not3 = Number(prompt("3. sınav notunu giriniz"));

const ortalama = Math.floor((not1 + not2 + not3) / 3);

if (ortalama >= 50) {
  console.log("Geçti. Not ortalaması: " + ortalama);
} else {
  console.log("Kaldı. Not ortalaması: " + ortalama);
}