function updateClock() {
    // Get current UTC time
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);

    // Nepal time is UTC+5:45 (5*60 + 45 = 345 minutes)
    const nepalTime = new Date(utc + 345 * 60000);

    const hour = nepalTime.getHours() % 12;
    const minute = nepalTime.getMinutes();
    const second = nepalTime.getSeconds();

    const hourDeg = (hour + minute / 60) * 30; // 360/12 = 30
    const minuteDeg = (minute + second / 60) * 6; // 360/60 = 6
    const secondDeg = second * 6; // 360/60 = 6

    document.querySelector('.hour').style.transform = `rotate(${hourDeg}deg)`;
    document.querySelector('.minute').style.transform = `rotate(${minuteDeg}deg)`;
    document.querySelector('.sec').style.transform = `rotate(${secondDeg}deg)`;

    setTimeout(updateClock, 1000); // Recursive call
}

updateClock();


// const interval = setInterval(() => {
//     let time = new Date();
//     let hour = time.getHours();
//     let minute = time.getMinutes();
//     let second = time.getSeconds();
//     document.getElementById("clock").innerHTML = `${hour} : ${minute} : ${second}`;
// }, 1000);