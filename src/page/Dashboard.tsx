import { URL_REDIRECT } from "@/data/env";
import { CreateShortenedURL } from "@/features/url/components";
import type { UrlsType } from "@/features/url/schemas";
import api from "@/lib/api";
import { useAuth } from "@/stores";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Dashboard() {
  const { token } = useAuth();

  const [yourUrls, setYourUrls] = useState<UrlsType>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!token) return;

    const getYourTodos = async () => {
      try {
        setError(undefined);
        const { data } = await api.get("/urls", {
          params: { limit: 5, page: 1 },
        });
        setYourUrls(data);

        console.log(data);
      } catch {
        setError("Something went wrong! Refresh page");
      }
    };

    getYourTodos();
  }, [token]);

  return (
    <main className="text-wrap w-full  p-4 grid grid-cols-1 gap-4 max-w-4xl mx-auto">
      <div className="border border-neutral-200 p-4 rounded-lg space-y-4">
        <div className="w-full flex items-center justify-between gap-4">
          <h2 className="text-xl font-medium capitalize">Shorten URL</h2>
        </div>

        <CreateShortenedURL />
      </div>

      <div className="border border-neutral-200 p-4 rounded-lg space-y-4">
        <div className="w-full flex items-center justify-between gap-4">
          <h2 className="text-xl font-medium capitalize">Your links</h2>
          <NavLink to={"/urls"} className={"underline"}>
            See all
          </NavLink>
        </div>

        <div className="space-y-2 divide-y divide-neutral-200">
          {yourUrls &&
            yourUrls.data.map(({ token, url }, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 pb-2"
              >
                <p className="text-xs">{url}</p>
                <a href={`${URL_REDIRECT}/${token}`} target="_blank">
                  {URL_REDIRECT}/{token}
                </a>
              </div>
            ))}
        </div>
      </div>
    </main>
  );
}
