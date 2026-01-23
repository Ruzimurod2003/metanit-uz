import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Арифметические функции в C# - Metanit',
  description: 'Полное руководство по арифметическим операторам в C#: сложение, вычитание, умножение, деление. Класс Math, инкремент, декремент и составные операторы.',
};

export default function ArifmetikFunctionsPage() {
  const additionCode = `int a = 10;
int b = 5;
int sum = a + b;
Console.WriteLine($"Сумма: {sum}"); // Сумма: 15`;

  const allOperatorsCode = `int x = 10;
int y = 3;

// Сложение
Console.WriteLine($"Сложение: {x + y}");     // 13

// Вычитание
Console.WriteLine($"Вычитание: {x - y}");    // 7

// Умножение
Console.WriteLine($"Умножение: {x * y}");    // 30

// Деление
Console.WriteLine($"Деление: {x / y}");      // 3

// Остаток от деления
Console.WriteLine($"Остаток: {x % y}");      // 1`;

  const mathClassCode = `using System;

// Абсолютное значение
int abs = Math.Abs(-5);           // 5

// Возведение в степень
double power = Math.Pow(2, 3);    // 8

// Квадратный корень
double sqrt = Math.Sqrt(16);      // 4

// Максимум и минимум
int max = Math.Max(10, 20);       // 20
int min = Math.Min(10, 20);       // 10

// Округление
double round = Math.Round(3.7);   // 4
double floor = Math.Floor(3.7);   // 3
double ceil = Math.Ceiling(3.2);  // 4`;

  return (
    <div className="doc-container">
      <div className="doc-header">
        <h1>Арифметические функции в C#</h1>
        <p className="doc-last-update">Последнее обновление: 20.04.2025</p>
      </div>

      <p>
        В C# арифметические операции являются основой для выполнения математических 
        вычислений. Язык предоставляет стандартные арифметические операторы и 
        встроенный класс <code>Math</code> для сложных математических операций.
      </p>

      <h2>Основные арифметические операторы</h2>
      <p>
        C# поддерживает следующие арифметические операторы:
      </p>

      <h3>Сложение (+)</h3>
      <pre><code className="language-csharp">{additionCode}</code></pre>

      <h3>Все операторы</h3>
      <pre><code className="language-csharp">{allOperatorsCode}</code></pre>

      <h2>Класс Math</h2>
      <p>
        Для выполнения сложных математических операций используется статический 
        класс <code>Math</code>:
      </p>
      <pre><code className="language-csharp">{mathClassCode}</code></pre>

      <h2>Инкремент и декремент</h2>
      <pre><code className="language-csharp">{`int counter = 5;

// Постинкремент - сначала используется, потом увеличивается
Console.WriteLine(counter++);  // 5
Console.WriteLine(counter);    // 6

// Преинкремент - сначала увеличивается, потом используется
Console.WriteLine(++counter);  // 7

// Декремент работает аналогично
Console.WriteLine(counter--);  // 7
Console.WriteLine(counter);    // 6`}</code></pre>

      <h2>Составные операторы присваивания</h2>
      <pre><code className="language-csharp">{`int num = 10;

num += 5;  // num = num + 5;  результат: 15
num -= 3;  // num = num - 3;  результат: 12
num *= 2;  // num = num * 2;  результат: 24
num /= 4;  // num = num / 4;  результат: 6
num %= 4;  // num = num % 4;  результат: 2`}</code></pre>
    </div>
  );
}
