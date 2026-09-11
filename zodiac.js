function zodiacSign(){
    let month = document.getElementById("month").value;
    let day = document.getElementById("day").value;
    if(month == 1){
        if(day>=1&& day<=19){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Capricorn";
        }else if(day>=20&& day<=31){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Aquarius";
        }
    }
    else if(month == 2){
        if(day>=1&& day<=18){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Aquarius";
        }else if(day>=19&& day<=29){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Pisces";
        }
    }
    else if(month == 3){
        if(day>=1&& day<=20){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Pisces";
        }else if(day>=21&& day<=31){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Aries";
        }
    }
    else if(month == 4){
        if(day>=1&& day<=19){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Aries";
        }else if(day>=20&& day<=30){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Taurus";
        }
    }
    else if(month == 5){
        if(day>=1&& day<=20){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Taurus";
        }else if(day>=21&& day<=31){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Gemini";
        }
    }
    else if(month == 6){
        if(day>=1&& day<=20){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Gemini";
        }else if(day>=21&& day<=30){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Cancer";
        }
    }
    else if(month == 7){
        if(day>=1&& day<=22){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Cancer";
        }else if(day>=23&& day<=31){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Leo";
        }
    }
    else if(month == 8){
        if(day>=1&& day<=22){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Leo";
        }else if(day>=23&& day<=31){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Virgo";
        }
    }
    else if(month == 9){
        if(day>=1&& day<=22){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Virgo";
        }else if(day>=23&& day<=30){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Libra";
        }
    }
    else if(month == 10){
        if(day>=1&& day<=22){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Libra";
        }else if(day>=23&& day<=31){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Scorpio";
        }
    }
    else if(month == 11){
        if(day>=1&& day<=21){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Scorpio";
        }else if(day>=22&& day<=30){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Sagittarius";
        }
    }
    else if(month == 12){
        if(day>=1&& day<=21){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Sagittarius";
        }else if(day>=22&& day<=31){
            document.getElementById("p1").innerHTML = "Your zodiac sign is Capricorn";
        }
    }
}