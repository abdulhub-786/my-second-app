
"use client";

import { useEffect, useState, type FormEvent } from "react";

type Task = {
  id: number;
  title: string;
  category: string;
  completed: boolean;
};

// PROPS TYPE
type TaskCardProps = {
  task: Task;
  onComplete: (id: number) => void;
  onDelete: (id: number) => void;
};

// TASK CARD COMPONENT
function TaskCard({ task, onComplete, onDelete }: TaskCardProps) {
  return (
    <div className="flex items-center gap-3 border  bg-white p-4 transition hover:border-indigo-200 hover:shadow-md">

      <div className="flex min-w-0 items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onComplete(task.id)}
          className="h-5 w-5 shrink-0 cursor-pointer accent-indigo-600"
        />

        <div className="min-w-0">
          <h3 className={`truncate font-semibold ${
            task.completed
              ? "text-slate-400 line-through"
              : "text-slate-800"
          }`}>
            {task.title}
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            {task.category}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
          task.completed
            ? "bg-green-100 text-green-700"
            : "bg-orange-100 text-orange-700"
        }`}>
          {task.completed ? "Completed" : "Pending"}
        </span>

        <button
          onClick={() => onDelete(task.id)}
          className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

// MAIN WEBSITE
export default function Home() {

  // ARRAY + useState
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Learn JavaScript Arrays",
      category: "Learning",
      completed: false,
    },
    {
      id: 2,
      title: "Practice React Hooks",
      category: "Practice",
      completed: true,
    },
    {
      id: 3,
      title: "Complete Website Project",
      category: "Project",
      completed: false,
    },
  ]);

  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Learning");

  // useEffect
  useEffect(() => {
    document.title = "StudyFlow | Task Manager";
  }, []);

  // ADD TASK FUNCTION
  function addTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (input.trim() === "") {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: input.trim(),
      category: category,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  }

  // COMPLETE TASK FUNCTION
  function completeTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // DELETE TASK FUNCTION
  function deleteTask(id: number) {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  }

  // LOOPS: COUNT TASKS
  let completedCount = 0;
  let pendingCount = 0;

  for (const task of tasks) {
    if (task.completed) {
      completedCount++;
    } else {
      pendingCount++;
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">

      {/* HEADER */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-indigo-700">
              StudyFlow<span className="text-orange-500">.</span>
            </h1>
            <p className="text-xs text-slate-400">
              Smart Student Dashboard
            </p>
          </div>

          <div className="rounded-xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
            Student Panel
          </div>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-6xl px-5 py-10">

        {/* WELCOME SECTION */}
        <section className="mb-8">
          <p className="mb-2 text-sm font-semibold text-indigo-600">
            YOUR PERSONAL WORKSPACE
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Manage Your Tasks
            <span className="text-indigo-600"> Easily.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Organize your daily activities, complete your goals
            and stay productive with StudyFlow.
          </p>
        </section>

        {/* STATISTICS */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-400">
              Total Tasks
            </p>
            <h3 className="mt-2 text-3xl font-extrabold">
              {tasks.length}
            </h3>
            <p className="mt-2 text-xs text-indigo-600">
              All your activities
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-400">
              Completed Tasks
            </p>
            <h3 className="mt-2 text-3xl font-extrabold text-green-600">
              {completedCount}
            </h3>
            <p className="mt-2 text-xs text-green-600">
              Successfully completed
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-400">
              Pending Tasks
            </p>
            <h3 className="mt-2 text-3xl font-extrabold text-orange-500">
              {pendingCount}
            </h3>
            <p className="mt-2 text-xs text-orange-500">
              Waiting to complete
            </p>
          </div>

        </section>

        {/* ADD TASK FORM */}
        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-xl font-bold">
            Create New Task
          </h2>

          <form onSubmit={addTask} className="flex flex-col gap-3 sm:flex-row">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your task name..."
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
            >
              <option>Learning</option>
              <option>Practice</option>
              <option>Project</option>
              <option>Personal</option>
            </select>

            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
            >
              + Add Task
            </button>

          </form>
        </section>

        {/* TASK LIST */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">
                My Tasks
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Manage your daily activities
              </p>
            </div>

            <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
              {tasks.length} Tasks
            </span>
          </div>

          <div className="space-y-3">

            {tasks.length === 0 ? (
              <div className="rounded-xl bg-slate-50 p-10 text-center">
                <p className="font-semibold text-slate-500">
                  No tasks available!
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Add your first task above.
                </p>
              </div>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onComplete={completeTask}
                  onDelete={deleteTask}
                />
              ))
            )}

          </div>

        </section>

        {/* FOOTER */}
        <footer className="py-8 text-center text-xs text-slate-400">
          © 2026 StudyFlow. Built with Next.js, React & Tailwind CSS.
        </footer>

      </div>
    </main>
  );
}
