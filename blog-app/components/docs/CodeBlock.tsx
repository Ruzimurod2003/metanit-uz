interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = 'csharp' }: CodeBlockProps) {
  return (
    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto my-4">
      <code className={`language-${language} text-sm`}>
        {code}
      </code>
    </pre>
  );
}
