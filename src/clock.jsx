import React, { useEffect, useState, useRef } from "react";
import "./Clock.css";

function Clock() {
  const [time, setTime] = useState(new Date());
  const [alarmTime, setAlarmTime] = useState("");
  const [alarmOn, setAlarmOn] = useState(false);
  const [ringing, setRinging] = useState(false);
  const audioRef = useRef(null);
  const firedRef = useRef(false);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Check alarm time
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const current = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;

      if (alarmOn && alarmTime === current && !firedRef.current) {
        firedRef.current = true;
        setRinging(true);
      }

      if (alarmTime !== current) {
        firedRef.current = false;
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [alarmOn, alarmTime]);

  // Alarm sound
  useEffect(() => {
    if (!ringing) return;

    let soundTimer;

    try {
      const audio = audioRef.current;

      if (audio && audio.state === "running") {
        const playSound = () => {
          const oscillator = audio.createOscillator();
          const gain = audio.createGain();

          oscillator.frequency.value = 880;
          gain.gain.value = 0.2;

          oscillator.connect(gain);
          gain.connect(audio.destination);

          oscillator.start();
          oscillator.stop(audio.currentTime + 0.3);
        };

        playSound();
        soundTimer = setInterval(playSound, 700);
      }
    } catch (error) {
      console.error(error);
    }

    return () => clearInterval(soundTimer);
  }, [ringing]);

  const setAlarm = async () => {
    if (!alarmTime) {
      alert("Please select alarm time");
      return;
    }

    try {
      if (!audioRef.current || audioRef.current.state === "closed") {
        audioRef.current = new window.AudioContext();
      }

      await audioRef.current.resume();
    } catch (error) {
      console.error("Audio unavailable", error);
    }

    firedRef.current = false;
    setRinging(false);
    setAlarmOn(true);
  };

  const stopAlarm = () => {
    setRinging(false);
    setAlarmOn(false);
    firedRef.current = false;
  };

  return (
    <div className="clock-container">
      <h1>Clock & Alarm</h1>

      <div className="time-box">
        <h2>
          {time.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          })}
        </h2>

        <p>
          {time.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      <div className="alarm-box">
        <h3>Set Your Alarm</h3>

        <input
          type="time"
          value={alarmTime}
          onChange={(e) => setAlarmTime(e.target.value)}
        />

        <button onClick={setAlarm} disabled={ringing}>
          Set Alarm
        </button>

        {alarmOn && !ringing && (
          <p className="alarm-status">Alarm set for {alarmTime}</p>
        )}

        {ringing && (
          <div className="ringing">
            <h2>🔔 Wake Up!</h2>
            <p>Your alarm is ringing!</p>
            <button className="stop-btn" onClick={stopAlarm}>
              Stop Alarm
            </button>
          </div>
        )}

        {!alarmOn && !ringing && (
          <p className="alarm-status">No active alarm</p>
        )}
      </div>
    </div>
  );
}

export default Clock;