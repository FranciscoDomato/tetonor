import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tab-menu-calculator',
  imports: [CommonModule, FormsModule],
  templateUrl: './calculator.component.html',
})
export class TabMenuCalculatorComponent {
  display = '0';
  expression = '';
  currentInput = '';
  operator = '';
  waitingForOperand = false;
  memory = 0;

  addNumber(num: number) {
    if (this.waitingForOperand) {
      this.currentInput = num.toString();
      this.waitingForOperand = false;
    } else {
      this.currentInput = this.currentInput === '0'
        ? num.toString()
        : this.currentInput + num;
    }
    this.updateDisplay();
  }

  addDecimal() {
    if (this.waitingForOperand) {
      this.currentInput = '0.';
      this.waitingForOperand = false;
    } else if (!this.currentInput.includes('.')) {
      this.currentInput += '.';
    }
    this.updateDisplay();
  }

  addOperator(op: string) {
    if (this.operator && !this.waitingForOperand) {
      this.calculate();
    }
    this.expression = this.currentInput + ' ' + op;
    this.operator = op;
    this.waitingForOperand = true;
  }

  // POTENCIAS
  power(exponent: number) {
    const num = parseFloat(this.currentInput || this.display);
    const result = Math.pow(num, exponent);
    this.display = result.toString();
    this.currentInput = result.toString();
    this.expression = `${num} ^ ${exponent}`;
    this.waitingForOperand = true;
  }

  powerY() {
    // Para x^y - guarda la base y espera el exponente
    if (this.waitingForOperand) {
      this.calculate();
    }
    this.expression = this.currentInput + ' ^';
    this.operator = '^';
    this.waitingForOperand = true;
  }

  // RAÍZ CUADRADA
  squareRoot() {
    const num = parseFloat(this.currentInput || this.display);
    if (num < 0) {
      this.display = 'Error';
      return;
    }
    const result = Math.sqrt(num);
    this.display = result.toString();
    this.currentInput = result.toString();
    this.expression = `√(${num})`;
    this.waitingForOperand = true;
  }

  // OTRAS OPERACIONES
  inverse() {
    const num = parseFloat(this.currentInput || this.display);
    if (num === 0) {
      this.display = 'Error';
      return;
    }
    const result = 1 / num;
    this.display = result.toString();
    this.currentInput = result.toString();
    this.expression = `1/(${num})`;
  }

  percentage() {
    const num = parseFloat(this.currentInput || this.display);
    const result = num / 100;
    this.display = result.toString();
    this.currentInput = result.toString();
    this.expression = `${num}%`;
  }

  toggleSign() {
    const num = parseFloat(this.currentInput || this.display);
    this.currentInput = (-num).toString();
    this.updateDisplay();
  }

  calculate() {
    if (!this.operator || this.waitingForOperand) return;

    const prev = parseFloat(this.display);
    const current = parseFloat(this.currentInput);
    let result = 0;

    switch (this.operator) {
      case '+': result = prev + current; break;
      case '-': result = prev - current; break;
      case '*': result = prev * current; break;
      case '/': result = current !== 0 ? prev / current : 0; break;
      case '^': result = Math.pow(prev, current); break;
    }

    if (current === 0 && this.operator === '/') {
      this.display = 'Error';
      return;
    }

    this.display = result.toString();
    this.currentInput = result.toString();
    this.expression = '';
    this.operator = '';
    this.waitingForOperand = true;
  }

  clear() {
    this.display = '0';
    this.expression = '';
    this.currentInput = '0';
    this.operator = '';
    this.waitingForOperand = false;
  }

  backspace() {
    if (this.currentInput.length > 1) {
      this.currentInput = this.currentInput.slice(0, -1);
    } else {
      this.currentInput = '0';
    }
    this.updateDisplay();
  }

  updateDisplay() {
    this.display = this.currentInput;
  }
}
