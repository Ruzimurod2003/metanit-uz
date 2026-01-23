import { ReactNode } from 'react';

interface DocLayoutProps {
  title: string;
  lastUpdate?: string;
  children: ReactNode;
}

export default function DocLayout({ title, lastUpdate, children }: DocLayoutProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2">{title}</h1>
      {lastUpdate && (
        <div className="text-gray-500 text-sm mb-6">
          Последнее обновление: {lastUpdate}
        </div>
      )}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        {children}
      </div>
    </div>
  );
}
