import React, { useState } from 'react';

const CalculatorApp: React.FC = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (displayValue.length >= 15 && !waitingForSecondOperand) return;
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplayValue('0.');
      setWaitingForSecondOperand(false);
      return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };
  
  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (isNaN(inputValue)) return;

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      if (result === 'Error') {
        clearAll('Error');
        return;
      }
      setDisplayValue(String(Number(result.toPrecision(15))));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };
  
  const calculate = (first: number, second: number, op: string): number | 'Error' => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case 'x': return first * second;
      case '/': 
        if (second === 0) return 'Error';
        return first / second;
      default: return second;
    }
  };

  const handleEquals = () => {
    if (!operator || firstOperand === null || waitingForSecondOperand) return;
    const secondOperand = parseFloat(displayValue);
    if(isNaN(secondOperand)) return;

    const result = calculate(firstOperand, secondOperand, operator);
     if (result === 'Error') {
      clearAll('Error');
      return;
    }
    setDisplayValue(String(Number(result.toPrecision(15))));
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(true);
  };

  const clearAll = (errText?: string) => {
    setDisplayValue(errText || '0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handlePercentage = () => {
    const currentValue = parseFloat(displayValue);
    if (isNaN(currentValue)) return;
    setDisplayValue(String(currentValue / 100));
  };

  const handleButtonClick = (value: string) => {
    if (displayValue === 'Error' && value !== 'C') return;

    if (/\d/.test(value)) {
      inputDigit(value);
    } else if (value === '.') {
      inputDecimal();
    } else if (['+', '-', 'x', '/'].includes(value)) {
      performOperation(value);
    } else if (value === '=') {
      handleEquals();
    } else if (value === 'C') {
      clearAll();
    } else if (value === '%') {
      handlePercentage();
    }
  };

  const getButtonClass = (btn: string) => {
    const isOperator = ['/', 'x', '-', '+', '='].includes(btn);
    if (isOperator) {
      return 'bg-blue-500 hover:bg-blue-600 text-white font-semibold';
    }
    if (['C', '%'].includes(btn)) {
      return 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500';
    }
    return 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600';
  };

  return (
    <div className="p-2 bg-gray-100 dark:bg-gray-800 h-full flex flex-col text-gray-900 dark:text-white">
      <div className="flex-grow flex items-end justify-end p-4">
        <p className="text-5xl font-light truncate" style={{ minHeight: '3.75rem' }}>{displayValue}</p>
      </div>
      <div className="grid grid-cols-4 grid-rows-5 gap-px bg-gray-400 dark:bg-gray-900 rounded-md overflow-hidden">
        {/* Row 1 */}
        <button onClick={() => handleButtonClick('C')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('C')}`}>C</button>
        <button onClick={() => handlePercentage()} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('%')}`}>%</button>
        <button onClick={() => handleButtonClick('/')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('/')}`}>/</button>
        <button onClick={() => handleButtonClick('x')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('x')}`}>x</button>
        
        {/* Row 2 */}
        <button onClick={() => handleButtonClick('7')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('7')}`}>7</button>
        <button onClick={() => handleButtonClick('8')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('8')}`}>8</button>
        <button onClick={() => handleButtonClick('9')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('9')}`}>9</button>
        <button onClick={() => handleButtonClick('-')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('-')}`}>-</button>
        
        {/* Row 3 */}
        <button onClick={() => handleButtonClick('4')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('4')}`}>4</button>
        <button onClick={() => handleButtonClick('5')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('5')}`}>5</button>
        <button onClick={() => handleButtonClick('6')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('6')}`}>6</button>
        <button onClick={() => handleButtonClick('+')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('+')}`}>+</button>

        {/* Rows 4 & 5 */}
        <button onClick={() => handleButtonClick('1')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('1')}`}>1</button>
        <button onClick={() => handleButtonClick('2')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('2')}`}>2</button>
        <button onClick={() => handleButtonClick('3')} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('3')}`}>3</button>
        <button onClick={() => handleEquals()} className={`p-4 text-xl transition-colors duration-200 row-span-2 ${getButtonClass('=')}`}>=</button>

        <button onClick={() => handleButtonClick('0')} className={`p-4 text-xl transition-colors duration-200 col-span-2 ${getButtonClass('0')}`}>0</button>
        <button onClick={() => inputDecimal()} className={`p-4 text-xl transition-colors duration-200 ${getButtonClass('.')}`}>.</button>
      </div>
    </div>
  );
};

export default CalculatorApp;
