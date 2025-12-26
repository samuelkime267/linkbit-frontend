import { Input } from "@/components";
import { CreateTodoForm } from "@/features/todo/components";
import type { TodosType } from "@/features/todo/schemas";
import api from "@/lib/api";
import { useAuth } from "@/stores";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Dashboard() {
  const { token } = useAuth();

  const [yourTodos, setYourTodos] = useState<TodosType>([]);
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!token) return;

    const getYourTodos = async () => {
      try {
        setError(undefined);
        const { data } = await api.get("/todos");
        setYourTodos(data.todos);

        console.log(data);
      } catch {
        setError("Something went wrong! Refresh page");
      }
    };

    getYourTodos();
  }, [token]);

  return (
    <main className="text-wrap w-full  p-4 grid grid-cols-2 gap-4">
      <div className="border border-neutral-200 p-4 rounded-lg space-y-4">
        <div className="w-full flex items-center justify-between gap-4">
          <h2 className="text-xl font-medium capitalize">Create Todo</h2>
        </div>

        <CreateTodoForm />
      </div>

      <div className="border border-neutral-200 p-4 rounded-lg space-y-4">
        <div className="w-full flex items-center justify-between gap-4">
          <h2 className="text-xl font-medium capitalize">Your todos</h2>
          <NavLink to={"/todos"} className={"underline"}>
            See all
          </NavLink>
        </div>

        <div className="space-y-2 divide-y divide-neutral-200">
          {yourTodos.map(({ title, status }, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-4 pb-2"
            >
              <p>{title}</p>
              <Input type="radio" defaultChecked={status} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
