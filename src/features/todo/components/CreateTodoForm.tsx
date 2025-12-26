import { Button, Input, TextArea } from "@/components";
import api from "@/lib/api";
import { useAuth } from "@/stores";
import { useEffect, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { todoBodySchema, type TodoBodyType } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { InfoIcon, LoaderCircleIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CreateTodoForm() {
  const [yourTodos, setYourTodos] = useState([]);
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<TodoBodyType>({
    resolver: zodResolver(todoBodySchema) as unknown as Resolver<TodoBodyType>,
  });

  const submit = async (bodyData: TodoBodyType) => {
    try {
      setIsLoading(true);
      setError(undefined);

      const { data } = await api.post("/todos/", bodyData);
      navigate(0);
      console.log("creation data", data);
    } catch (error) {
      if (!(error instanceof AxiosError)) {
        setError("Something went wrong");
        return;
      }
      setError(error.response?.data.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(submit)}>
      {error && (
        <div className="border w-full border-error flex items-center justify-start p-2 rounded-sm bg-error/10 gap-2">
          <InfoIcon className="size-4 text-error" />
          <p className="text-error text-sm">{error}</p>
        </div>
      )}

      <Input
        label="title"
        name="title"
        required
        register={register}
        error={errors.title?.message}
      />
      <TextArea
        label="description"
        name="description"
        register={register}
        error={errors.description?.message}
      />

      <Button type="submit">
        {isLoading ? (
          <LoaderCircleIcon className="text-white size-6" />
        ) : (
          "Create todo"
        )}
      </Button>
    </form>
  );
}
