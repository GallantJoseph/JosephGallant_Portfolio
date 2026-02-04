import "./Clock.css";
import { useEffect, useRef, useState } from "react";

const Clock = () => {
  const CLOCK_PADDING = 64;
  const DIGITS_WIDTH = 40;

  // Range used to populate the options in select component
  const MIN_HOURS = 0;
  const MAX_HOURS = 24;

  // Default values for the minimum and maximum range
  const DEFAULT_MIN_RANGE = 9;
  const DEFAULT_MAX_RANGE = 17;

  const [minRangeValue, setMinRangeValue] = useState(DEFAULT_MIN_RANGE);
  const [maxRangeValue, setMaxRangeValue] = useState(DEFAULT_MAX_RANGE);

  // Display the range properly with the default values on load
  const rangeXPos = CLOCK_PADDING + DIGITS_WIDTH / 2 + DIGITS_WIDTH * minRangeValue;
  const rangeWidth = Math.abs(maxRangeValue - minRangeValue) * DIGITS_WIDTH;

  // Populate the options to use for the Min and Max range Selects
  const options = Array.from(
      { length: MAX_HOURS - MIN_HOURS + 1 },
      (_, i) => (i + MIN_HOURS).toString()
  );

  const [hours, setHours] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // Time left in minutes
  const [minutesLeft, setMinutesLeft] = useState(0);

  const intervalRef = useRef(null);

  // Update the value of the time remaining and the range displayed when the minRange or maxRange change
  // Also handles the clock ticks (handleTimer)
  useEffect(() => {
    handleTimer();
    
    intervalRef.current = setInterval(handleTimer, 1000);

    return () => clearInterval(intervalRef.current);
  }, [minRangeValue, maxRangeValue]);

  const handleMinRangeChange = (value) => {
    const minRangeNumber = parseInt(value);

    if (minRangeNumber < maxRangeValue) {
      setMinRangeValue(minRangeNumber);
    } else {
      alert(
        "The value must be less than the maximum value. Please select a different value."
      );
    }
  };

  const handleMaxRangeChange = (value) => {
    const maxRangeNumber = parseInt(value);

    if (maxRangeNumber > minRangeValue) {
      setMaxRangeValue(maxRangeNumber);
    } else {
      alert(
        "The value must be greater than the minimum value. Please select a different value."
      );
    }
  };

  const handleTimer = () => {
    const currTime = new Date();

    setHours(currTime.getHours() + currTime.getMinutes() / 60);
    setSeconds(currTime.getSeconds());

    const minMinutes = minRangeValue * 60;
    const maxMinutes = maxRangeValue * 60;

    const currentMinutes = currTime.getHours() * 60 + currTime.getMinutes();

    // After active range
    if (currentMinutes >= maxMinutes) {
      setMinutesLeft(0);
      return;
    }

    // Before active range
    if (currentMinutes < minMinutes) {
      const total = maxMinutes - minMinutes;
      setMinutesLeft(total);
      return;
    }

    // During active range
    const remaining = maxMinutes - currentMinutes;
    setMinutesLeft(remaining);
  };

  return (
    <section id="clock-section">
      <h2>Linear Clock</h2>
      <div id="linear-clock">
        <div id="clock-numbers">
          <ul>
            <li className="large-digit">0</li>
            <li>|</li>
            <li>|</li>
            <li className="small-digit">3</li>
            <li>|</li>
            <li>|</li>
            <li className="large-digit">6</li>
            <li>|</li>
            <li>|</li>
            <li className="small-digit">9</li>
            <li>|</li>
            <li>|</li>
            <li className="large-digit">12</li>
            <li>|</li>
            <li>|</li>
            <li className="small-digit">15</li>
            <li>|</li>
            <li>|</li>
            <li className="large-digit">18</li>
            <li>|</li>
            <li>|</li>
            <li className="small-digit">21</li>
            <li>|</li>
            <li>|</li>
            <li className="large-digit">24</li>
          </ul>
        </div>
        <div
          id="clock-range"
          style={{ width: rangeWidth, left: rangeXPos }}
        ></div>
        <div id="clock-hand" style={{ left: hours * DIGITS_WIDTH }}></div>
        <div id="clock-seconds">
          <span id="seconds">{seconds}</span>
        </div>
        <div id="time-left">
          <h3>Active Time Remaining</h3>        
            <span className={!minutesLeft ? "red" : ""}>
              {Math.floor(minutesLeft / 60).toFixed(0)} Hour(s), {(minutesLeft % 60).toFixed(0)} Minute(s)
            </span>
        </div>
      </div>
      <div id="clock-min-max">
        <div id="min-range">
          <label htmlFor="minRangeSelect">Minimum Range</label>
          <br />
          <select
            name="minRangeSelect"
            id="minRangeSelect"
            onChange={(e) => {
              handleMinRangeChange(e.target.value);
            }}
            value={minRangeValue}
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div id="max-range">
          <label htmlFor="maxRangeSelect">Maximum Range</label>
          <br />
          <select
            name="maxRangeSelect"
            id="maxRangeSelect"
            onChange={(e) => {
              handleMaxRangeChange(e.target.value);
            }}
            value={maxRangeValue}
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
