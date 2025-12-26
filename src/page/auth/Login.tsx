import writingTodoImg from "@/assets/writing-todo.jpg";
import { NavLink } from "react-router-dom";
import { LoginForm } from "@/features/auth/components";

export default function Login() {
  return (
    <div className="grid grid-cols-2 w-full min-h-screen">
      <div>
        <img src={writingTodoImg} className="w-full h-full object-cover" />
      </div>
      <div className="flex items-center justify-center p-4 flex-col">
        <LoginForm />

        <p className="text-sm text-center mt-4">
          Don&apos;t have an account?{" "}
          <NavLink to="/register" className="text-sky-950 underline">
            Register
          </NavLink>
        </p>
      </div>
    </div>
  );
}
