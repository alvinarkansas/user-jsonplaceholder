import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "antd";
import { UserCard } from "~/components/UserCard";
import type { User } from "~/types";

export function meta() {
  return [
    { title: "User - JSONPlaceholder" },
    { name: "description", content: "Let's search and filter some users" },
  ];
}

export default function Home() {
  const { data, isLoading, error } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const result = await response.json();
      return result;
    },
  })

  return (
    <main className="w-full sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
      <section className="py-8 px-4 grid grid-cols-1 gap-4">
        {isLoading ? (
          Array.from({ length: 10 }, (_, i) => i).map((_) => {
            return (
              <div key={_} className="relative rounded-xl border border-primary/40 flex flex-col">
                <div className="flex flex-col gap-1.5 items-start rounded-t-xl border-b border-primary/40 bg-ntrl-300 p-3 grow">
                  <Skeleton.Button active size="small" style={{ width: 160 }} />
                  <Skeleton.Input active size="small" style={{ width: 240 }} />
                </div>

                <div className="py-4 px-3 bg-primary/40 rounded-b-xl" />

                <div className="absolute top-0 right-0 rounded-tr-xl rounded-bl-xl px-8 py-2.5 bg-primary/40 ring-inset ring-primary/40" />
              </div>

            );
          })
        ) : (data ?? []).map(user => {
          return (
            <UserCard
              title={user.name}
              description={`${user.company.name} | ${user.website}`}
              email={user.email}
              phone={user.phone}
              location={user.address.city}
            />
          )
        })}
      </section>
    </main >
  );
}
