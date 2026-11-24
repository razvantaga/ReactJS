import imagineCeas from '/images/clock.png';
import imagineOre from '/images/ac-ore.png';
import imagineMinute from '/images/ac-minute.png';
import imagineSecunde from '/images/ac-secunde.png';
import { useEffect, useRef } from 'react';
import { initClock } from '../lib/clock';

export default function Clock({ tasks, handleDisplayActivity }) {
    const hoursRef = useRef(null);
    const minutesRef = useRef(null);
    const secondsRef = useRef(null);

    useEffect(() => {
        initClock(hoursRef, minutesRef, secondsRef);
        const id = setInterval(() => {
            handleDisplayActivity();
            initClock(hoursRef, minutesRef, secondsRef)
        }, 500);
        return () => clearInterval(id);
    }, [tasks]);

    return (
        <>
            <div className="clock-wrapper" id="clockWrapper" style={{ backgroundImage: `url(${imagineCeas})` }}>
                <div id="hours" ref={hoursRef} style={{ backgroundImage: `url(${imagineOre})` }}></div>
                <div id="minutes" ref={minutesRef} style={{ backgroundImage: `url(${imagineMinute})` }}></div>
                <div id="seconds" ref={secondsRef} style={{ backgroundImage: `url(${imagineSecunde})` }}></div>
            </div>
        </>
    );
}

