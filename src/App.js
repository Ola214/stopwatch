import { useState } from 'react';
import { useEffect } from 'react';
import FormattedTime from './components/FormattedTime/FormattedTime';
import Button from './components/Button/Button';
import styles from '../src/styles/global.scss';


const App = () => {
  const [time, setTime] = useState(0);        // czas w ms
  const [intervalId, setIntervalId] = useState(null);

  // Funkcja startująca odliczanie
   const startTimer = () => {
    if (!intervalId) {
      const id = setInterval(() => {
        setTime(prev => prev + 10);
      }, 10);
      setIntervalId(id);
    }
   };

  // Funkcja zatrzymująca odliczanie
   const stopTimer = () => {
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
   };

  // Funkcja resetująca czas
   const resetTimer = () => {
    setTime(0);
   };

  // Czyszczenie interval przy odmontowaniu komponentu
   useEffect(() => {
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
   }, [intervalId]);

   return (
    <div className={styles.global}>
      <FormattedTime time={ time } />
      <div className="buttons">
        <Button onClick={startTimer}>Start</Button>
        <Button onClick={stopTimer}>Stop</Button>
        <Button onClick={resetTimer}>Reset</Button>
      </div>
    </div>
   );
};

export default App;
