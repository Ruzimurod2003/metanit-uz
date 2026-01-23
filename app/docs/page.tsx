import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Документация - Metanit',
  description: 'Полная документация по C#, Entity Framework Core и GTK. Учебные материалы, руководства и примеры кода для разработчиков.',
};

export default function DocsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Документация</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">C# Documentation</h2>
          
          <div className="space-y-3">
            <div>
              <h3 className="text-xl font-medium mb-2">Введение</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  <Link href="/docs/csharp/introduction/start/begin" className="text-blue-600 hover:underline">
                    Начало работы с C#
                  </Link>
                </li>
                <li>
                  <Link href="/docs/csharp/introduction/start/install" className="text-blue-600 hover:underline">
                    Установка
                  </Link>
                </li>
                <li>
                  <Link href="/docs/csharp/introduction/functions/arifmetik-functions" className="text-blue-600 hover:underline">
                    Арифметические функции
                  </Link>
                </li>
                <li>
                  <Link href="/docs/csharp/introduction/functions/logic-functions" className="text-blue-600 hover:underline">
                    Логические функции
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-medium mb-2">Entity Framework Core</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  <Link href="/docs/csharp/ef-core/ef-core-start/start" className="text-blue-600 hover:underline">
                    Начало работы с EF Core
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-medium mb-2">GTK</h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  <Link href="/docs/csharp/gtk/fixed-container" className="text-blue-600 hover:underline">
                    Контейнер Fixed
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
