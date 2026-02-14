import { useEffect, useState } from "react";

function Horloge() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [heures, minutes, secondes] = time.split(":");

  return (
    <div className="container">
      <div className="container__heures">{heures}</div>
      <span>:</span>
      <div className="container__minutes">{minutes}</div>
      <span>:</span>
      <div className="container__secondes">{secondes}</div>
    </div>
  );
}

export default Horloge;
