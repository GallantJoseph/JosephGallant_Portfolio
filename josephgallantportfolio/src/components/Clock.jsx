import "./Clock.css";
import { useEffect, useRef, useState } from "react";

const Clock = () => {
  const CLOCK_PADDING = 64;
  const DIGITS_WIDTH = 40;

  // Range value used to populate the options in select components
  const MIN_HOURS = 0;
  const MAX_HOURS = 24;
  const HOURS_INCREMENT = 3;

  // Default values for the Start Time and End Time
  const DEFAULT_START_TIME = 9;
  const DEFAULT_END_TIME = 17;

  const CLOCK_SEPARATOR = '|';

  const [startTimeValue, setStartTimeValue] = useState(DEFAULT_START_TIME);
  const [endTimeValue, setEndTimeValue] = useState(DEFAULT_END_TIME);

  // Display the range properly with the default values on load
  const rangeXPos = CLOCK_PADDING + DIGITS_WIDTH / 2 + DIGITS_WIDTH * startTimeValue;
  const rangeWidth = Math.abs(endTimeValue - startTimeValue) * DIGITS_WIDTH;

  // Populate the options to use for the Min and Max range Selects
  const options = Array.from(
      { length: MAX_HOURS - MIN_HOURS + 1 },
      (_, i) => (i + MIN_HOURS).toString()
  );

  const [time, setTime] = useState(new Date());


  // Time left in minutes
  const [minutesLeft, setMinutesLeft] = useState(0);

  const intervalRef = useRef(null);

  let clockDigitElements = [];

  for (let i = MIN_HOURS;i <= MAX_HOURS; i += HOURS_INCREMENT) {
    // Even numbers are large, odd numbers are small
    let isLargeDigit = i % (HOURS_INCREMENT * 2) == 0;

    clockDigitElements.push(<li key={`digit-${i}`} className = {isLargeDigit ? "large-digit": "small-digit"}>{i}</li>)

    // Add the separators if not at the end
    if (i < MAX_HOURS) {
          clockDigitElements.push(
      <li key={`separator-${i}-1`}>{CLOCK_SEPARATOR}</li>,
      <li key={`separator-${i}-2`}>{CLOCK_SEPARATOR}</li>
  );
    }
  }


  // Update the value of the time remaining and the range displayed when the Start Time or End Time change
  // Also handles the clock ticks (handleTimer)
  useEffect(() => {
    handleTimer();
    
    intervalRef.current = setInterval(handleTimer, 1000);

    return () => clearInterval(intervalRef.current);
  }, [startTimeValue, endTimeValue]);

  const handleStartTimeChange = (value) => {
    const startTimeNumber = parseInt(value);

    if (startTimeNumber < endTimeValue) {
      setStartTimeValue(startTimeNumber);
    } else {
      alert(
        "The value must be less than the maximum value. Please select a different value."
      );
    }
  };

  const handleEndTimeChange = (value) => {
    const endTimeNumber = parseInt(value);

    if (endTimeNumber > startTimeValue) {
      setEndTimeValue(endTimeNumber);
    } else {
      alert(
        "The value must be greater than the minimum value. Please select a different value."
      );
    }
  };

  const handleTimer = () => {
    const currTime = new Date();

    setTime(currTime);

    const minMinutes = startTimeValue * 60;
    const maxMinutes = endTimeValue * 60;

    const currentMinutes = currTime.getHours() * 60 + currTime.getMinutes();

    // After active time range
    if (currentMinutes >= maxMinutes) {
      setMinutesLeft(0);
      return;
    }

    // Before active time range
    if (currentMinutes < minMinutes) {
      const total = maxMinutes - minMinutes;
      setMinutesLeft(total);
      return;
    }

    // During active time range
    const remaining = maxMinutes - currentMinutes;
    setMinutesLeft(remaining);
  };

  return (
    <section id="clock-section">
      <h2>Linear Clock</h2>
      <div id="linear-clock">
        <div id="clock-numbers">
          <ul>
            {clockDigitElements.map((element) => element)}
          </ul>
        </div>
        <div
          id="clock-range"
          style={{ width: rangeWidth, left: rangeXPos }}
        ></div>
        <div id="clock-hand" style={{ left: (time.getHours() + (time.getMinutes() / 60)) * DIGITS_WIDTH }}>|</div>
        <div id="clock-seconds">
          <span id="seconds">{time.getSeconds()}</span>
        </div>
        <div id="time-left">
          <h3>Active Time Remaining</h3>        
            <span className={!minutesLeft ? "red" : minutesLeft < 60 ? "yellow" : null}>
              {Math.floor(minutesLeft / 60).toFixed(0)} Hour(s), {(minutesLeft % 60).toFixed(0)} Minute(s)
            </span>
        </div>
      </div>
      <div id="clock-start-end">
        <div id="start-time">
          <label htmlFor="startTimeSelect">Start Time</label>
          <br />
          <select
            name="startTimeSelect"
            id="startTimeSelect"
            onChange={(e) => {
              handleStartTimeChange(e.target.value);
            }}
            value={startTimeValue}
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div id="end-time">
          <label htmlFor="endTimeSelect">End Time</label>
          <br />
          <select
            name="endTimeSelect"
            id="endTimeSelect"
            onChange={(e) => {
              handleEndTimeChange(e.target.value);
            }}
            value={endTimeValue}
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};
export default Clock;
