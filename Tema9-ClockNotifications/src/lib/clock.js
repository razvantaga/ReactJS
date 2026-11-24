export const initClock = (hoursRef, minutesRef, secondsRef) => {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();

    const secDeg = s * 6;
    const minDeg = m * 6 + s * 0.1;
    const hourDeg = (h % 12) * 30 + m * 0.5;

    if (secondsRef.current) {
        secondsRef.current.style.transform = `translate(-50%, -50%) rotate(${secDeg}deg)`;
    }
    if (minutesRef.current) {
        minutesRef.current.style.transform = `translate(-50%, -50%) rotate(${minDeg}deg)`;
    }
    if (hoursRef.current) {
        hoursRef.current.style.transform = `translate(-50%, -50%) rotate(${hourDeg}deg)`;
    }
};