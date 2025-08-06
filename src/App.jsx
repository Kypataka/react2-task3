import { useState } from 'react';
import styles from'./app.module.css';

export function App() {
	const [display, setDisplay] = useState('0')
	const [operand, setOperand] = useState('')
	const [currentOperator, setcurrentOperator] = useState()

	const num = [7, 8, 9, 4, 5, 6, 1, 2, 3, 0]

	const digit = num.map((element, index) => {
		if (element === 0) {
			return(
				<button key = {index} className={styles.buttonZero} onClick={() => click(element)}>{element}</button>
			)
		} else {
			return (
				<button key = {index} className={styles.button} onClick={() => click(element)}>{element}</button>
			)
		}
	})

	const clear = () => {setDisplay('0')}

	const click = (num) => {
		if (display.length === 1 && display === '0' && num === 0) {
			return
		} else {
			if(display === '0') {
				setDisplay('' + String(num))
			} else {
			setDisplay(display + String(num))
			}
		}
	}

	const handleOperator = (operator) => {

		switch (operator) {
			case '+' :
						setOperand(Number(display))
						setcurrentOperator('+')
						setDisplay('0')
				break;
			case '-' : setOperand(Number(display))
						setcurrentOperator('-')
						setDisplay('0')
				break;
			case '=' : 	if(currentOperator === '+') {
						setDisplay(operand + Number(display))
						} else if((currentOperator === '-')) {
							setDisplay(operand - Number(display))
						}
				break;
			default:
				break;
		}
	}

	return (
		<>
			<div className={styles.windowCalc}>
				<div className={styles.inputDisplay}>{display}
					</div>
						<div className={styles.buttons}>
							<div className={styles.buttonsContainer}>{digit}</div>
							<div className={styles.operatorContauner}>
								<button className={styles.operator} onClick={() => handleOperator('+')}>+</button>
								<button className={styles.operator}onClick={() => handleOperator('-')}>-</button>
								<button className={styles.operator} onClick={clear}>C</button>
								<button className={styles.operator}onClick={() => handleOperator('=')}>=</button>
							</div>
					</div>
				</div>
		</>
	)
}
