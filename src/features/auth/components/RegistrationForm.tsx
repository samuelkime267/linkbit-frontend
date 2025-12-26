import { useAuth } from "@/stores";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUpSchema, type SignUpBodyType } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import api from "@/lib/api";
import { AxiosError } from "axios";
import { Button, Input } from "@/components";
import { InfoIcon, LoaderCircleIcon } from "lucide-react";

export default function RegistrationForm() {
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setToken, setUser } = useAuth();

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<SignUpBodyType>({
    resolver: zodResolver(signUpSchema) as unknown as Resolver<SignUpBodyType>,
  });

  const submit = async (bodyData: SignUpBodyType) => {
    try {
      setIsLoading(true);
      setError(undefined);

      const { data } = await api.post("/auth/signup", bodyData);
      setToken(data.token.accessToken);
      setUser({
        id: data.user._id,
        name: data.user.name,
        email: data.user.email,
      });
      navigate("/dashboard");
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
    <form className="w-full space-y-4 max-w-sm" onSubmit={handleSubmit(submit)}>
      <h2 className="text-2xl font-bold text-center capitalize mb-8">
        Enter your details to register
      </h2>

      {error && (
        <div className="border w-full border-error flex items-center justify-start p-2 rounded-sm bg-error/10 gap-2">
          <InfoIcon className="size-4 text-error" />
          <p className="text-error text-sm">{error}</p>
        </div>
      )}

      <Input
        label="Name"
        name="name"
        required
        placeholder="John Doe"
        error={errors.name?.message}
        register={register}
      />
      <Input
        label="Email"
        type="email"
        name="email"
        required
        placeholder="example@gmail.com"
        error={errors.email?.message}
        register={register}
      />
      <Input
        label="Password"
        type="password"
        name="password"
        required
        placeholder="Enter your password"
        error={errors.password?.message}
        register={register}
      />
      <Input
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        required
        placeholder="Enter your password"
        error={errors.confirmPassword?.message}
        register={register}
      />
      <Button type="submit">
        {isLoading ? (
          <LoaderCircleIcon className="text-white size-6" />
        ) : (
          "Register"
        )}
      </Button>
    </form>
  );
}
