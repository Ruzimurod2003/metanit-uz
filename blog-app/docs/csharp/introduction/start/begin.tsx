import DocLayout from '@/components/docs/DocLayout';
import CodeBlock from '@/components/docs/CodeBlock';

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
    <DocLayout title="Начало работы с C#" lastUpdate="20.04.2025">
      <p>
        C# - это современный, объектно-ориентированный язык программирования, 
        разработанный Microsoft как часть платформы .NET.
      </p>

      <h2>Первая программа</h2>
      <p>
        Давайте создадим нашу первую программу на C#. Традиционно это программа 
        &quot;Hello, World!&quot;, которая выводит приветствие на экран.
      </p>

      <CodeBlock code={code} language="csharp" />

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
      <CodeBlock code="dotnet build" language="bash" />
      
      <p>
        Для запуска программы:
      </p>
      <CodeBlock code="dotnet run" language="bash" />
    </DocLayout>
  );
}
