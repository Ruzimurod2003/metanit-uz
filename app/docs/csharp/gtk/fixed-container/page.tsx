import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Контейнер Fixed в GTK - Metanit',
  description: 'Руководство по контейнеру Fixed в GTK для C#. Абсолютное позиционирование виджетов, методы Put и Move, установка размеров и работа с координатами.',
};

export default function GtkFixedContainerPage() {
  const basicCode = `using Gtk;

var app= Application.New("com.metanit", Gio.ApplicationFlags.DefaultFlags);

app.OnActivate += (sender, _) =>
{
    var window = new Window();
    window.Title = "METANIT.COM";
    window.DefaultWidth = 250;
    window.DefaultHeight = 200;
  
    Fixed fix = Fixed.New();

    // Создание кнопки
    Button button1 = Button.NewWithLabel("Button 1");
    // Размещение кнопки в контейнере Fixed на координатах (50, 50)
    fix.Put(button1, 50, 50);

    // Еще одна кнопка
    Button button2 = Button.NewWithLabel("Button 2");
    // Размещение кнопки в контейнере Fixed на координатах (150, 100)
    fix.Put(button2, 150, 100);

    window.Child = fix;

    window.Application = (Application) sender;
    window.Show();
};

app.RunWithSynchronizationContext(null);`;

  const sizeRequestCode = `using Gtk;

var app= Application.New("com.metanit", Gio.ApplicationFlags.DefaultFlags);

app.OnActivate += (sender, _) =>
{
    var window = new Window();
    window.Title = "METANIT.COM";
    window.DefaultWidth = 250;
    window.DefaultHeight = 200;
  
    Fixed fix = Fixed.New();

    // Создание кнопки
    Button button1 = Button.NewWithLabel("Button 1");
    // ширина - 120 пикселей, высота - 30
    button1.SetSizeRequest(120, 30);
    // Размещение кнопки в контейнере Fixed на координатах (50, 50)
    fix.Put(button1, 50, 50);

    // Еще одна кнопка
    Button button2 = Button.NewWithLabel("Button 2");
    // ширина - 90 пикселей, высота - 50
    button2.SetSizeRequest(90, 50);
    // Размещение кнопки в контейнере Fixed на координатах (150, 100)
    fix.Put(button2, 150, 100);

    window.Child = fix;

    window.Application = (Application) sender;
    window.Show();
};

app.RunWithSynchronizationContext(null);`;

  const xmlCode = `<?xml version="1.0" encoding="UTF-8"?>
<interface>
  <object class="GtkWindow" id="window">
    <property name="visible">True</property>
    <property name="title">METANIT.COM</property>
    <property name="default-width">250</property>
    <property name="default-height">200</property>
    <child>
        <object class="GtkFixed">
          <child>
            <object class="GtkButton">
              <property name="label">Button 1</property>
              <property name="width-request">120</property>
              <property name="height-request">30</property>
              <property name="margin-start">50</property>
              <property name="margin-top">50</property>
            </object>
          </child>

          <child>
            <object class="GtkButton">
              <property name="label">Button 2</property>
              <property name="width-request">90</property>
              <property name="height-request">50</property>
              <property name="margin-start">150</property>
              <property name="margin-top">100</property>
            </object>
          </child>

        </object>
      </child>
  </object>
</interface>`;

  const moveCode = `// Перемещение button1 на новые координаты (70, 70)
fix.Move(button1, 70, 70);`;

  return (
    <div className="doc-container">
      <div className="doc-header">
        <h1>Контейнер Fixed</h1>
        <p className="doc-last-update">Последнее обновление: 20.04.2025</p>
      </div>

      <p>
        Контейнер <strong>Fixed</strong> в GTK представляет контейнер для размещения виджетов 
        с абсолютным позиционированием. В отличие от других контейнеров, таких как{' '}
        <code>Box</code> или <code>Grid</code>, <strong>Fixed</strong> позволяет точно 
        указывать координаты (X, Y) для каждого дочернего элемента.
      </p>

      <p>Основные характеристики <code>Fixed</code>:</p>
      <ul>
        <li>
          <p>Абсолютное позиционирование: виджеты размещаются по точным координатам</p>
        </li>
        <li>
          <p>Фиксированный размер: контейнер не изменяет размеры автоматически</p>
        </li>
        <li>
          <p>
            Простота концепции и соответственно использования. Лучше использовать для 
            простых форм или когда нужен полный контроль над позиционированием.
          </p>
        </li>
        <li>
          <p>
            Низкая гибкость: не подходит для адаптивных интерфейсов, в частности, 
            для окон, которые должны менять размер, так как виджеты не будут 
            перемещаться автоматически.
          </p>
        </li>
      </ul>

      <p>
        Для создания контейнера <code>Fixed</code> применяется статический метод{' '}
        <code>Fixed.New()</code>, который не принимает параметров:
      </p>
      <pre><code className="language-csharp">Fixed fix = Fixed.New();</code></pre>

      <p>Основные методы класса <code>Fixed</code>:</p>
      <ul>
        <li>
          <p>
            <code>Put(Widget widget, int x, int y)</code>: добавляет виджет на указанные 
            координаты x и y
          </p>
        </li>
        <li>
          <p>
            <code>Move(Widget widget, int x, int y)</code>: перемещает существующий виджет 
            на точку с координатами x и y
          </p>
        </li>
        <li>
          <p>
            <code>Remove(Widget widget)</code>: удаляет виджет
          </p>
        </li>
        <li>
          <p>
            <code>GetChildPosition(Widget widget, out int x, out int y)</code>: получает 
            текущие координаты виджета
          </p>
        </li>
      </ul>

      <p>
        Таким образом, для добавления виджетов используется метод <code>Put()</code>, 
        который принимает сам виджет и координаты X, Y:
      </p>
      <pre><code className="language-csharp">{basicCode}</code></pre>

      <img src="/pics/2.13.png" alt="контейнер Fixed в GTK на языке программирования C#" />

      <p>
        При абсолютном позиционировании мы можем применять у виджетов метод{' '}
        <code>SetSizeRequest(width, height)</code> для установки абсолютных значений 
        ширины и высоты:
      </p>
      <pre><code className="language-csharp">{sizeRequestCode}</code></pre>

      <img src="/pics/2.14.png" alt="абсолютные размеры в контейнере Fixed в GTK на языке программирования C#" />

      <p>
        Вместо использования метода <code>SetSizeRequest()</code> у виджетов также можно 
        напрямую установить свойства <code>WidthRequest</code> и <code>HeightRequest</code>{' '}
        для установки соответственно желательной ширины и высоты.
      </p>

      <p>Пример определения аналогичного контейнера в XML:</p>
      <pre><code className="language-xml">{xmlCode}</code></pre>

      <h3>Перемещение виджетов</h3>
      <p>
        С помощью метода <code>Move()</code> можно перемещать уже добавленные виджеты:
      </p>
      <pre><code className="language-csharp">{moveCode}</code></pre>
    </div>
  );
}
