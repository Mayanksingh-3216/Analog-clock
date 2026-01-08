const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const sec = document.getElementById("sec");
setInterval(() => {
    const d = new Date();
    const htime = d.getHours();
    const mtime = d.getMinutes();
    const stime = d.getSeconds();
    const hrotation = 30 * htime + mtime / 2;
    const mrotation = 6 * mtime;
    const srotation = 6 * stime;

    hour.style.transform = ` rotate(${hrotation}deg)`;
    minute.style.transform = ` rotate(${mrotation}deg)`;
    sec.style.transform = ` rotate(${srotation}deg)`;

}, 1000);
