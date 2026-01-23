import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Логические функции и операторы в C# - Metanit',
  description: 'Изучите логические операции в C#: операторы сравнения, логические операторы, условные конструкции if-else, switch, тернарный оператор и короткое замыкание.',
};

export default function LogicFunctionsPage() {
  const comparisonCode = `int a = 10;
int b = 5;

Console.WriteLine(a == b);  // false (равно)
Console.WriteLine(a != b);  // true  (не равно)
Console.WriteLine(a > b);   // true  (больше)
Console.WriteLine(a < b);   // false (меньше)
Console.WriteLine(a >= b);  // true  (больше или равно)
Console.WriteLine(a <= b);  // false (меньше или равно)`;

  const logicalCode = `bool isAdult = true;
bool hasLicense = false;

// Логическое И (AND)
Console.WriteLine(isAdult && hasLicense);  // false

// Логическое ИЛИ (OR)
Console.WriteLine(isAdult || hasLicense);  // true

// Логическое НЕ (NOT)
Console.WriteLine(!isAdult);               // false`;

  const conditionalCode = `int age = 20;

if (age >= 18)
{
    Console.WriteLine("Вы совершеннолетний");
}
else
{
    Console.WriteLine("Вы несовершеннолетний");
}`;

  const switchCode = `int dayNumber = 3;
string dayName;

switch (dayNumber)
{
    case 1:
        dayName = "Понедельник";
        break;
    case 2:
        dayName = "Вторник";
        break;
    case 3:
        dayName = "Среда";
        break;
    default:
        dayName = "Неизвестный день";
        break;
}

Console.WriteLine(dayName);  // Среда`;

  const ternaryCode = `int age = 20;
string message = age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
Console.WriteLine(message);  // Совершеннолетний`;

  return (
    <div className="doc-container">
      <div className="doc-header">
        <h1>Логические функции и операторы в C#</h1>
        <p className="doc-last-update">Последнее обновление: 20.04.2025</p>
      </div>

      <p>
        Логические операции в C# используются для принятия решений в программе. 
        Они возвращают булевы значения (<code>true</code> или <code>false</code>) 
        и являются основой для создания условных конструкций.
      </p>

      <h2>Операторы сравнения</h2>
      <p>
        Операторы сравнения используются для сравнения двух значений:
      </p>
      <pre><code className="language-csharp">{comparisonCode}</code></pre>

      <h2>Логические операторы</h2>
      <p>
        Логические операторы позволяют комбинировать несколько условий:
      </p>
      <pre><code className="language-csharp">{logicalCode}</code></pre>

      <h2>Условный оператор if-else</h2>
      <p>
        Оператор <code>if-else</code> используется для выполнения кода в 
        зависимости от условия:
      </p>
      <pre><code className="language-csharp">{conditionalCode}</code></pre>

      <h2>Оператор switch</h2>
      <p>
        Оператор <code>switch</code> используется для выбора одного из нескольких 
        вариантов выполнения кода:
      </p>
      <pre><code className="language-csharp">{switchCode}</code></pre>

      <h2>Тернарный оператор</h2>
      <p>
        Тернарный оператор - это сокращенная форма <code>if-else</code>:
      </p>
      <pre><code className="language-csharp">{ternaryCode}</code></pre>

      <h2>Короткое замыкание</h2>
      <p>
        Операторы <code>&&</code> и <code>||</code> используют короткое замыкание 
        - если результат известен после вычисления первого операнда, второй не вычисляется:
      </p>
      <pre><code className="language-csharp">{`int x = 5;
int y = 0;

// y == 0 вычисляется только если x > 10 (что false)
if (x > 10 && y == 0)
{
    Console.WriteLine("Условие выполнено");
}

// y > 0 не вычисляется, так как x == 5 уже true
if (x == 5 || y > 0)
{
    Console.WriteLine("Условие выполнено");
}`}</code></pre>
    </div>
  );
}
