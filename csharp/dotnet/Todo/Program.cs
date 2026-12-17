using System.Text.Json;
using TodoApp.DTOs;
using TodoApp.Models;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapGet("/", () => "Hello World!");

app.MapGet("/health", () => Results.Ok(new { msg = "Healthy." }));

// List<Todo> todos = [new Todo() { Id = 1, Title = "Wash", Done = true }];
// todos.Add(new Todo() { Id = 2, Title = "Dance", Done = false });
List<Todo> todos = [];

app.MapPost("todos", (CreateTodoDto todo) =>
{
    Todo newTodo = new()
    {
        Title=todo.Title,
    };
    todos.Add(newTodo);
    Console.WriteLine($"todo: {todo}");
});

app.MapGet("/todos", () =>
{
    //Get all todos, build the json response, return.
    return Results.Ok(new { todos });
});

app.MapPut("/todos/{todoId}", (string todoId, UpdateTodoDto update) =>
{
    Console.WriteLine($"{JsonSerializer.Serialize(update, new JsonSerializerOptions{WriteIndented = true})}");
    var existingTodo = todos.FirstOrDefault(t => t.Id.ToString() == todoId);
    Console.WriteLine($"EX:{existingTodo.Title}");
    if (existingTodo == null)
    {
        return Results.NotFound(new { message = "Todo not found." });
    }
    if (update.Title != null)
        existingTodo.Title = update.Title;
    if (update.Done != null)
        existingTodo.Done = (bool)update.Done;
    // return Results.NoContent();
    return Results.Ok(todos);

});

app.MapDelete("/todos/{todoId}", (string todoId) =>
{
    var existingTodo = todos.FirstOrDefault(i => i.Id.ToString() == todoId);
    if (existingTodo != null)
    {
        todos.Remove(existingTodo);
    }
    return Results.Ok(todos);
});
// app.MapGet("/hello", () => "hello");

app.Run();



