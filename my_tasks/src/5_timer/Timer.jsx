import { useEffect, useState } from "react";
import useTimer from "./hooks/useTimer";


function formatTime(time) {
    const m = Math.floor(time / 60).toString().padStart(2, "0");
    const s = (time % 60).toString().padStart(2, "0");
    return `${m}:${s}`

    // Math.floor округляет число вниз до целого, то есть берём только целые минуты
    // .padStart(2, "0") добавляет нужное количество "0" в начале строки, чтобы она имела длину 2.
}

function Timer() {
    const [inputMinutes, setInputMinutes] = useState(25)
    const { start, pause, reset, timeLeft } = useTimer(inputMinutes);

    return (
        <>
            <input
                type="number"
                value={inputMinutes}
                onChange={(e) => setInputMinutes(e.target.value)}
                min={1} />

            <p>{formatTime(timeLeft)}</p>

            <button onClick={() => start()}>Start</button>
            <button onClick={() => pause()}>Pause</button>
            <button onClick={() => reset()}>Reset</button>
        </>
    )
}

export default Timer;