"use client";

import { useEffect, useState } from "react";

// Counts down to session.expires. Auth.js pushes this date forward every
// time the session is read, so the countdown resets to about 30 days when
// the page is refreshed. It is only a live demo of useEffect and setInterval.
// Same idea as the clock from lecture: useState + useEffect + setInterval,
// and the cleanup function clears the timer.
export default function SessionTimer({ expires }: { expires: string }) {
    const [timeLeft, setTimeLeft] = useState("");

    useEffect(() => {
        function update() {
            const diff = new Date(expires).getTime() - Date.now();
            if (diff <= 0) {
                setTimeLeft("Expired");
                return;
            }
            const totalSeconds = Math.floor(diff / 1000);
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
        }

        update();
        const id = setInterval(update, 1000);
        return () => clearInterval(id);
    }, [expires]);

    return (
        <p>
            <strong>Session expires in:</strong> {timeLeft || "..."}
        </p>
    );
}
