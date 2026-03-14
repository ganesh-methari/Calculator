let display = document.getElementById("display");

function press(value){
    display.value = display.value + value;
}

function calculate(){
    let result = display.value;

    try{
        display.value = eval(result);
    }
    catch{
        display.value = "Error";
    }
}

function clearDisplay(){
    display.value = "";
}