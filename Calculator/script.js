const display = document.getElementById('display');
let expresion  = '';

function updatedisplay(){
    display.textContent = expresion || '0'
}


function appendNumber(num){
    if(num === '.'){
        const lasNum = expresion.split(/[-+*/]/).pop();
        if(lasNum.includes('.')) return;
    }
    expresion += num
    updatedisplay()
}

function appendOperator(op){
    if(!expresion) return;

    const lastChar = expresion.slice(-1);
    if(['+', '-' , '*' , '/'].includes(lastChar)) return;

    expresion += op
    updatedisplay();
}

function calculate(){
    try{
        const result = eval(expresion)

        if (result === undefined) return;

        expresion = result.toString();
        updatedisplay()
    }catch{
        expresion = '';
        display.textContent = 'Error'
    }
}

function clearDisplay(){
    expresion = ' ';
    display.textContent = '0';
}

