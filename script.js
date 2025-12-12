var name = prompt("Ismingizni kiriting")
var age = +prompt("Yoshingizni kiriting")
var qoshish = +prompt ("Masalani yeching 3+2")
var ayrish = +prompt ("Masalani yeching 30-15")
var kopaytirish = +prompt ("Masalani yeching 5*3")
var bolish = +prompt ("Masalani yeching 20/2")
var qoldiq = +prompt ("Masalani yeching 7%3")
alert ("Natijani ko'rish uchun Consolega kiring")
var a = +prompt(`1-sonni kiriting`)
var b = +prompt(`2-sonni kiriting`)
var c = +prompt(`3-sonni kiriting`)
console.log(`Sizning ismingiz: ${name}`)
console.log(`Sizning yoshingiz: ${age}`)
if (qoshish==5) {
    console.log(`Javobingiz to'g'ri 5`)
} else {
    console.log(`Javobingiz noto'g'ri ${qoshish}, to'g'ri javob 5`)
}
if (ayrish==15) {
    console.log(`Javobingiz to'g'ri 15`)
} else {
    console.log(`Javobingiz noto'g'ri ${ayrish}, to'g'ri javob 15`)
}
if (kopaytirish==15) {
    console.log(`Javobingiz to'g'ri 15`)
} else {
    console.log(`Javobingiz noto'g'ri ${kopaytirish}, to'g'ri javob 15`)
}
if (bolish==10) {
    console.log(`Javobingiz to'g'ri 10`)
} else {
    console.log(`Javobingiz noto'g'ri ${bolish}, to'g'ri javob 10`)
}
if (qoldiq==1) {
    console.log(`Javobingiz to'g'ri 1`)
} else {
    console.log(`Javobingiz noto'g'ri ${qoldiq}, to'g'ri javob 1`)
}
if (age<=18) {
    alert(`Yoshsiz, o'qishingiz kerak`)
}else if (age<=50){
    alert(`Yoshingiz ${age}da ishlashingiz kerak`)
}else if(age<=59){
    alert(`Yoshingiz ${age}da yaqinda pensiyaga chiqasiz`)
}else if(age<=150){
    alert(`Yoshingiz ${age}da pesiyanerga o'xshaysiz, agar tirik bo'lsangiz`)
}else{
    alert(`Nimadur noto'g'ri ketib qoldi`)
}
if ((a>b&&a<c)||(a<b&&a>c)) {
    middle = a;    
} else if ((b>a&&b<<c)||(b<a&&b>c)) {
    middle = b;
} else {
    middle = c;
}
alert("O'rtadagi son: " + middle);
