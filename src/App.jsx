import { useState } from 'react';
import styles from'./app.module.css';

export function App() {
  const [display, setDisplay] = useState('0');
  const [firstNumber, setFirstNumber] = useState(null);
  const [operation, setOperation] = useState(null);

  const handleNumber = (num) => {
    if (display === '0' && num !== '0') {
      setDisplay(num);
    } else if (display !== '0') {
      setDisplay(display + num);
    }
  };

  const handleOperation = (op) => {
    if (op === 'C') {
      setDisplay('0');
      setFirstNumber(null);
      setOperation(null);
      return;
    }

    if (op === '=') {
      if (firstNumber && operation) {
        const result = calculate(firstNumber, display, operation);
        setDisplay(result.toString());
      }
      setFirstNumber(null);
      setOperation(null);
      return;
    }

    setFirstNumber(display);
    setOperation(op);
    setDisplay('0');
  };

  const calculate = (a, b, op) => {
    const numA = parseInt(a);
    const numB = parseInt(b);

    switch(op) {
      case '+': return numA + numB;
      case '-': return numA - numB;
      default: return numB;
    }
  };

    return (
    <div className={styles['calculator-container']}>
      <div className={styles.calculator}>
        <div className={styles.display}>{display}</div>

        <div className={styles['buttons-grid']}>
          {/* Первая строка */}
          <div className={styles['button-row']}>
            <button className={styles.btn} onClick={() => handleNumber('7')}>7</button>
            <button className={styles.btn} onClick={() => handleNumber('8')}>8</button>
            <button className={styles.btn} onClick={() => handleNumber('9')}>9</button>
            <button className={`${styles.btn} ${styles.operation}`} onClick={() => handleOperation('+')}>+</button>
          </div>

          {/* Вторая строка */}
          <div className={styles['button-row']}>
            <button className={styles.btn} onClick={() => handleNumber('4')}>4</button>
            <button className={styles.btn} onClick={() => handleNumber('5')}>5</button>
            <button className={styles.btn} onClick={() => handleNumber('6')}>6</button>
            <button className={`${styles.btn} ${styles.operation}`} onClick={() => handleOperation('-')}>-</button>
          </div>

          {/* Третья строка */}
          <div className={styles['button-row']}>
            <button className={styles.btn} onClick={() => handleNumber('1')}>1</button>
            <button className={styles.btn} onClick={() => handleNumber('2')}>2</button>
            <button className={styles.btn} onClick={() => handleNumber('3')}>3</button>
            <button className={`${styles.btn} ${styles.equals}`} onClick={() => handleOperation('=')}>=</button>
          </div>

          {/* Четвертая строка */}
          <div className={styles['button-row']}>
            <button className={`${styles.btn} ${styles.zero}`} onClick={() => handleNumber('0')}>0</button>
            <button className={`${styles.btn} ${styles.clear}`} onClick={() => handleOperation('C')}>C</button>
          </div>
        </div>
      </div>
    </div>
  );
}
