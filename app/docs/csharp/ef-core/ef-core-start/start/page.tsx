import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Начало работы с Entity Framework Core - Metanit',
  description: 'Полное руководство по началу работы с EF Core: установка, создание моделей, DbContext, миграции и CRUD операции. ORM для .NET разработчиков.',
};

export default function EfCoreStartPage() {
  const installCode = `dotnet add package Microsoft.EntityFrameworkCore
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools`;

  const modelCode = `using System;
using System.ComponentModel.DataAnnotations;

namespace MyApp.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }
        
        [Required]
        [MaxLength(100)]
        public string Name { get; set; }
        
        [Required]
        [EmailAddress]
        public string Email { get; set; }
        
        public DateTime CreatedAt { get; set; }
    }
}`;

  const dbContextCode = `using Microsoft.EntityFrameworkCore;
using MyApp.Models;

namespace MyApp.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            // Дополнительная конфигурация моделей
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasIndex(e => e.Email).IsUnique();
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETDATE()");
            });
        }
    }
}`;

  const configureCode = `using Microsoft.EntityFrameworkCore;
using MyApp.Data;

var builder = WebApplication.CreateBuilder(args);

// Добавление DbContext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

app.Run();`;

  const migrationCode = `# Создание миграции
dotnet ef migrations add InitialCreate

# Применение миграции к базе данных
dotnet ef database update

# Откат миграции
dotnet ef database update PreviousMigrationName

# Удаление последней миграции
dotnet ef migrations remove`;

  const crudCode = `using Microsoft.EntityFrameworkCore;
using MyApp.Data;
using MyApp.Models;

public class UserService
{
    private readonly ApplicationDbContext _context;

    public UserService(ApplicationDbContext context)
    {
        _context = context;
    }

    // CREATE
    public async Task<User> CreateUserAsync(User user)
    {
        user.CreatedAt = DateTime.Now;
        _context.Users.Add(user);
        await _context.SaveChangesAsync();
        return user;
    }

    // READ
    public async Task<User?> GetUserByIdAsync(int id)
    {
        return await _context.Users.FindAsync(id);
    }

    public async Task<List<User>> GetAllUsersAsync()
    {
        return await _context.Users.ToListAsync();
    }

    // UPDATE
    public async Task<User?> UpdateUserAsync(int id, User updatedUser)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null) return null;

        user.Name = updatedUser.Name;
        user.Email = updatedUser.Email;
        
        await _context.SaveChangesAsync();
        return user;
    }

    // DELETE
    public async Task<bool> DeleteUserAsync(int id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null) return false;

        _context.Users.Remove(user);
        await _context.SaveChangesAsync();
        return true;
    }
}`;

  return (
    <div className="doc-container">
      <div className="doc-header">
        <h1>Начало работы с Entity Framework Core</h1>
        <p className="doc-last-update">Последнее обновление: 20.04.2025</p>
      </div>

      <p>
        <strong>Entity Framework Core (EF Core)</strong> - это современная объектно-реляционная 
        система отображения (ORM) для .NET. Она позволяет разработчикам работать с базами 
        данных, используя объекты .NET, избавляя от необходимости писать большую часть 
        SQL-кода.
      </p>

      <h2>Установка EF Core</h2>
      <p>
        Для начала работы необходимо установить необходимые NuGet пакеты:
      </p>
      <pre><code className="language-bash">{installCode}</code></pre>

      <h2>Создание модели</h2>
      <p>
        Модель - это класс C#, который представляет таблицу в базе данных:
      </p>
      <pre><code className="language-csharp">{modelCode}</code></pre>

      <h2>Создание DbContext</h2>
      <p>
        <code>DbContext</code> - это центральный класс для работы с базой данных. 
        Он управляет подключением к БД и позволяет выполнять запросы:
      </p>
      <pre><code className="language-csharp">{dbContextCode}</code></pre>

      <h2>Настройка подключения</h2>
      <p>
        В <code>Program.cs</code> необходимо зарегистрировать DbContext:
      </p>
      <pre><code className="language-csharp">{configureCode}</code></pre>

      <p>
        В <code>appsettings.json</code> добавьте строку подключения:
      </p>
      <pre><code className="language-json">{`{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=MyAppDb;Trusted_Connection=True;"
  }
}`}</code></pre>

      <h2>Миграции</h2>
      <p>
        Миграции позволяют создавать и обновлять схему базы данных:
      </p>
      <pre><code className="language-bash">{migrationCode}</code></pre>

      <h2>CRUD операции</h2>
      <p>
        Пример сервиса для выполнения основных операций с данными:
      </p>
      <pre><code className="language-csharp">{crudCode}</code></pre>

      <h2>Основные возможности EF Core</h2>
      <ul>
        <li><strong>LINQ запросы</strong> - использование языка LINQ для запросов к БД</li>
        <li><strong>Отслеживание изменений</strong> - автоматическое отслеживание изменений в объектах</li>
        <li><strong>Миграции</strong> - управление схемой БД через код</li>
        <li><strong>Lazy Loading</strong> - отложенная загрузка связанных данных</li>
        <li><strong>Eager Loading</strong> - загрузка связанных данных сразу</li>
        <li><strong>Raw SQL</strong> - возможность выполнения сырых SQL запросов</li>
      </ul>

      <h2>Следующие шаги</h2>
      <p>
        После освоения базовых операций рекомендуется изучить:
      </p>
      <ul>
        <li>Связи между таблицами (One-to-One, One-to-Many, Many-to-Many)</li>
        <li>Сложные запросы с использованием LINQ</li>
        <li>Оптимизация производительности</li>
        <li>Работа с транзакциями</li>
        <li>Использование хранимых процедур</li>
      </ul>
    </div>
  );
}
