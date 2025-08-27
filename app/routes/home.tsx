import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { UserFilter } from "~/components/UserFilter";
import { UserList } from "~/components/UserList";
import type { User } from "~/types";

export function meta() {
  return [
    { title: "User - JSONPlaceholder" },
    { name: "description", content: "Let's search and filter some users" },
    { name: "og:title", content: "User - JSONPlaceholder" },
    { name: "og:description", content: "Let's search and filter some users" },
    { name: "og:url", content: "https://user-jsonplaceholder.vercel.app/" },
    { name: "og:img", content: "https://user-jsonplaceholder.vercel.app/og-img.png" },
  ];
}

export default function Home() {
  const [users, setUsers] = useState<User[] | undefined>(undefined);
  const { data, isLoading, error } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const result = await response.json();
      return result;
    },
  })

  useEffect(() => {
    setUsers(data)
  }, [data])

  return (
    <main className="w-full sm:max-w-sm md:max-w-xl xl:max-w-2xl mx-auto relative">
      <UserFilter data={data} onFilter={setUsers} />
      <UserList data={users} isLoading={isLoading} error={error} />
    </main>
  )
}
