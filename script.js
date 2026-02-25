//add your js functions here
document.getElementById("startButton").addEventListener("click", getHoroscope)
buildDateTable();
buildMonthTable();
let monthLengthArr = [31,28,31,30,31,30,31,31,30,31,30,31];
let signArr = ["lol", "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"];
let adviceArrName = ["stuff", ", remember to enjoy the journey, not just the destination, and allow yourself time for rest.", ", foster deeper emotional connections and bridge the gap between your ideas and your feelings.", ", ground your imaginative, empathetic nature with practical steps to turn dreams into reality. ", ", cultivate patience and think before acting to avoid unnecessary conflict.", ", embrace flexibility and step out of your comfort zone to avoid becoming too rigid.", ", focus your energy to avoid scattered efforts; balance your intellectual side with emotional awareness.", ", prioritize self-care and set boundaries to protect your emotional energy.", ", practice humility and listen to others' perspectives to make your leadership more effective.", ", let go of perfectionism; allow yourself to make mistakes and appreciate the progress.", ", cultivate inner confidence and stop relying on external validation to make decisions.", ", practice forgiveness and release grudges to free yourself from negative emotional weight.", ", stay grounded in reality while chasing your big dreams to avoid disappointment."]
let adviceArr = ["stuff", "Remember to enjoy the journey, not just the destination, and allow yourself time for rest.", "Foster deeper emotional connections and bridge the gap between your ideas and your feelings.", "Ground your imaginative, empathetic nature with practical steps to turn dreams into reality. ", "Cultivate patience and think before acting to avoid unnecessary conflict.", "Embrace flexibility and step out of your comfort zone to avoid becoming too rigid.", "Focus your energy to avoid scattered efforts; balance your intellectual side with emotional awareness.", "Prioritize self-care and set boundaries to protect your emotional energy.", "Practice humility and listen to others' perspectives to make your leadership more effective.", "Let go of perfectionism; allow yourself to make mistakes and appreciate the progress.", "Cultivate inner confidence and stop relying on external validation to make decisions.", "Practice forgiveness and release grudges to free yourself from negative emotional weight.", "Stay grounded in reality while chasing your big dreams to avoid disappointment."]
let imgArr = ["rando", "images/capricorn.webp", "images/aquarius.webp", "images/pisces.webp", "images/aries2.webp", "images/taurus.webp", "images/gemini.webp", "images/cancer.webp", "images/leo.webp", "images/virgo.webp", "images/libra.webp", "images/scorpio.webp", "images/sagittarius.webp"]
function getHoroscope(){
    document.getElementById("sign").innerHTML = "";
    document.getElementById("advice").innerHTML = "";
    let inputMonth = document.getElementById("month-select").value - 1;
    let inputDay = document.getElementById("birthday-select").value;
    let sign = constValue(inputMonth, inputDay);
    if(Number(inputDay) > Number(monthLengthArr[inputMonth])){
        document.getElementById("day-check").innerHTML = "Please enter a valid date";
        return null;
    }
    assignAdvice(sign);
}
function constValue(inputMonth, inputDay){
    let dayNum = 0;
    for(let i = 0; i < inputMonth; i++){
        dayNum = Number(dayNum) + Number(monthLengthArr[i]);
    }
    dayNum = Number(dayNum) + Number(inputDay);
    let signUser = (dayNum >= 356) ? 1 :
                   (dayNum >= 326) ? 12 :
                   (dayNum >= 296) ? 11 : 
                   (dayNum >= 266) ? 10 :
                   (dayNum >= 235) ? 9 :
                   (dayNum >= 204) ? 8 :
                   (dayNum >= 172) ? 7 :
                   (dayNum >= 141) ? 6 :
                   (dayNum >= 110) ? 5 :
                   (dayNum >= 80) ? 4 :
                   (dayNum >= 50) ? 3 :
                   (dayNum >= 20) ? 2 :
                   (dayNum <= 19) ? 1 : false;
    return signUser;
}

function assignAdvice(signUser){
    let userName = document.getElementById("name").value
    document.getElementById("sign").innerHTML = signArr[signUser];
    if(userName != ""){
        document.getElementById("advice").innerHTML = userName + adviceArrName[signUser];
    } else {
        document.getElementById("advice").innerHTML = userName + adviceArr[signUser];
    }
    document.body.style.backgroundImage = `url(${imgArr[signUser]})`;
}


function buildDateTable(){
    let o = "";
    for(let i = 1; i < 32; i++){
        o += "<option value=" + i + ">" + i + "</option>"
    }
    
    document.getElementById("birthday-select").innerHTML = o;
}   

function buildMonthTable(){
    let o = "";
    for(let i = 1; i < 13; i++){
        o += "<option value=" + i + ">" + i + "</option>"
    }
    
    document.getElementById("month-select").innerHTML = o;
}
