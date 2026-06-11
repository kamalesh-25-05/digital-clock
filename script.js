
function displayTime() {
    let dataTime = new Date()
    let hours = dataTime.getHours()
    let minutes = dataTime.getMinutes()
    let seconds = dataTime.getSeconds()
    let session = 'AM'
    if (hours > 12) {
        hours = hours - 12
        session = 'PM'
    }
    document.getElementById('hours').innerText = (hours)
    document.getElementById('minutes').innerText = padZero(minutes)
    document.getElementById('seconds').innerText = padZero(seconds)
    document.getElementById('ampm').innerText = session
}

function padZero(num) {
    return num < 10 ? '0' + num : num
}
setInterval(displayTime, 500)