const rastgeleSayi = Math.floor(Math.random() * 100) + 1;

let tahmin = Number(prompt("1 ile 100 arasında bir sayı tahmin edin"));

while (tahmin !== rastgeleSayi) {

  if (tahmin < rastgeleSayi) {
    tahmin = Number(prompt("Daha büyük bir sayı giriniz"));
  } 
  
  else if (tahmin > rastgeleSayi) {
    tahmin = Number(prompt("Daha küçük bir sayı giriniz"));
  }

}

alert("Tebrikler! Doğru tahmin: " + rastgeleSayi);