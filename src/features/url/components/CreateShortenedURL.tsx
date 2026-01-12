import { Button, Input } from "@/components";
import api from "@/lib/api";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { shortenUrlSchema, type ShortenUrlType } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { InfoIcon, LoaderCircleIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CreateShortenedURL() {
  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<ShortenUrlType>({
    resolver: zodResolver(
      shortenUrlSchema
    ) as unknown as Resolver<ShortenUrlType>,
  });

  const submit = async (bodyData: ShortenUrlType) => {
    try {
      setIsLoading(true);
      setError(undefined);

      const { data } = await api.post("/urls", bodyData);
      console.log("creation data", data);
      navigate(0);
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
        label="URL"
        name="url"
        required
        register={register}
        error={errors.url?.message}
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
