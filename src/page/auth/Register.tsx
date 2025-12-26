import writingTodoImg from "@/assets/writing-todo.jpg";
import { RegistrationForm } from "@/features/auth/components";
import { NavLink } from "react-router-dom";

export default function Register() {
  return (
    <div className="grid grid-cols-2 w-full min-h-screen">
      <div>
        <img src={writingTodoImg} className="w-full h-full object-cover" />
      </div>
      <div className="flex items-center justify-center p-4 flex-col">
        <RegistrationForm />

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <NavLink to="/login" className="text-sky-950 underline">
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
}
