function updateClock(){
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');

    const timeString = `${hours}:${mins}:${secs}`
    console.log(timeString)
    const clockContainer = document.getElementById('clock')
    clockContainer.innerHTML = ''

    for(let char of timeString){
        if(char === ':'){
            const colon = document.createElement('div');
            colon.className = 'colon';
            colon.innerHTML = ':';
            clockContainer.appendChild(colon);
        }
        else{
            const digit = document.createElement('div');
            digit.className = 'digit';
            digit.innerText = char;
            clockContainer.appendChild(digit)
        }
    }
}
updateClock();
setInterval(updateClock, 1000)