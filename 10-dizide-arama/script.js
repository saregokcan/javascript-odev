const isimler = ["Ali", "Ayşe", "Mehmet", "Serap"];

const arananIsim = prompt("Bir isim giriniz");


// 1. yöntem → includes()

if (isimler.includes(arananIsim)) {
  console.log("includes yöntemi: İsim listede var");
} else {
  console.log("includes yöntemi: İsim listede yok");
}


// 2. yöntem → for döngüsü

let bulundu = false;

for (let i = 0; i < isimler.length; i++) {

  if (isimler[i] === arananIsim) {
    bulundu = true;
  }

}

if (bulundu) {
  console.log("for döngüsü: İsim listede var");
} else {
  console.log("for döngüsü: İsim listede yok");
}