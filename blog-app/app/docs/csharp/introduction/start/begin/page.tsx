import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Начало работы с C# - Metanit',
  description: 'Изучите основы программирования на C#. Первая программа Hello World, компиляция и запуск C# приложений. Подробное объяснение кода для начинающих.',
};

export default function BeginPage() {
  const code = `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}`;

  return (
    <div className="doc-container">
      <div className="doc-header">
        <h1>Начало работы с C#</h1>
        <p className="doc-last-update">Последнее обновление: 20.04.2025</p>
      </div>

      <p>
        C# - это современный, объектно-ориентированный язык программирования, 
        разработанный Microsoft как часть платформы .NET.
      </p>

      <h2>Первая программа</h2>
      <p>
        Давайте создадим нашу первую программу на C#. Традиционно это программа 
        &quot;Hello, World!&quot;, которая выводит приветствие на экран.
      </p>

      <pre><code className="language-csharp">{code}</code></pre>

      <h3>Объяснение кода</h3>
      <ul>
        <li>
          <code>using System;</code> - подключение пространства имен System
        </li>
        <li>
          <code>class Program</code> - объявление класса Program
        </li>
        <li>
          <code>static void Main()</code> - точка входа в программу
        </li>
        <li>
          <code>Console.WriteLine()</code> - метод для вывода текста в консоль
        </li>
      </ul>

      <h2>Компиляция и запуск</h2>
      <p>
        Для компиляции программы используйте команду:
      </p>
      <pre><code className="language-bash">dotnet build</code></pre>
      
      <p>
        Для запуска программы:
      </p>
      <pre><code className="language-bash">dotnet run</code></pre>
    </div>
  );
}
