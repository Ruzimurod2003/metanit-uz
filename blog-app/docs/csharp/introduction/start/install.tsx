import DocLayout from '@/components/docs/DocLayout';
import CodeBlock from '@/components/docs/CodeBlock';

export default function InstallPage() {
  return (
    <DocLayout title="Установка .NET SDK" lastUpdate="20.04.2025">
      <p>
        Для разработки на C# необходимо установить .NET SDK (Software Development Kit). 
        SDK включает в себя все необходимые инструменты для создания, компиляции и 
        запуска приложений на C#.
      </p>

      <h2>Установка на Windows</h2>
      <ol>
        <li>
          Перейдите на официальный сайт{' '}
          <a href="https://dotnet.microsoft.com/download" target="_blank" rel="noopener noreferrer">
            dotnet.microsoft.com
          </a>
        </li>
        <li>Скачайте последнюю версию .NET SDK</li>
        <li>Запустите установщик и следуйте инструкциям</li>
      </ol>

      <h2>Проверка установки</h2>
      <p>
        После установки откройте командную строку или терминал и выполните команду:
      </p>
      <CodeBlock code="dotnet --version" language="bash" />

      <p>
        Если установка прошла успешно, вы увидите номер версии установленного SDK.
      </p>

      <h2>Создание нового проекта</h2>
      <p>
        Для создания нового консольного приложения выполните:
      </p>
      <CodeBlock 
        code={`dotnet new console -n MyFirstApp
cd MyFirstApp
dotnet run`} 
        language="bash" 
      />

      <h2>Выбор IDE</h2>
      <p>
        Для разработки на C# рекомендуются следующие среды разработки:
      </p>
      <ul>
        <li><strong>Visual Studio</strong> - полнофункциональная IDE от Microsoft</li>
        <li><strong>Visual Studio Code</strong> - легковесный редактор с расширениями</li>
        <li><strong>JetBrains Rider</strong> - кроссплатформенная IDE</li>
      </ul>
    </DocLayout>
  );
}
