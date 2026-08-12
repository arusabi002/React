import { useEffect, useState } from "react";
import useTimer from "./hooks/useTimer";

import "./Timer.scss"


function formatTime(time) {
    const m = Math.floor(time / 60).toString().padStart(2, "0");
    const s = (time % 60).toString().padStart(2, "0");
    return `${m}:${s}`

    // Math.floor округляет число вниз до целого, то есть берём только целые минуты
    // .padStart(2, "0") добавляет нужное количество "0" в начале строки, чтобы она имела длину 2.
}

console.log(window.innerWidth, window.innerHeight)

function Timer() {
    const [inputValue, setInputValue] = useState(0);
    const [runningMinutes, setRunningMinutes] = useState(25);
    const { start, pause, reset, timeLeft } = useTimer(runningMinutes, inputValue);

    return (
        <div className="body">
            <div className="timerWindow">
                <div className="buttonsBlock">
                    <button className="commonBtn" onClick={() => pause()}>Pause</button>
                    <input
                        type="number"
                        placeholder="Enter time(min)"
                        onChange={(e) => setInputValue(e.target.value)}
                        min={1} />
                    <button className="commonBtn" onClick={() => reset()}>Reset</button>
                </div>


                <p>{formatTime(timeLeft)}</p>

                <button className="mainBtn" onClick={() => {setRunningMinutes(inputValue); start(); }}>Start</button>


            </div>
            <div className="decor"></div>
        </div>
    )
}

export default Timer;