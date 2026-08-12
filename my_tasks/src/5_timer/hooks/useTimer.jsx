import { useState, useEffect } from "react";

function useTimer(initialValue = 25, inputValue) {
    const [timeLeft, setTimeLeft] = useState(initialValue * 60);
    const [isRunning, setRunning] = useState(false);

    const start = () => {
        setTimeLeft(inputValue * 60);
        setRunning(true);
    }

    const pause = () => {
        setRunning(false);
    }

    const reset = () => {
        setTimeLeft(initialValue * 60);
        setRunning(false);
    }

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev < 1) {
                    setRunning(false);
                    clearInterval(interval)
                    return 0;
                }
                return prev - 1;
            })
        }, 1000);

        // prev - это текущее значение timeLeft
        // (при использовании просто timeLeft, может выдаваться несвежее занчение, 
        // так как интервал - это ассинхронная функция)

        return () => clearInterval(interval);

    }, [isRunning])

    return { start, pause, reset, timeLeft };
}

export default useTimer;