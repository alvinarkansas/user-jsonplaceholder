import { UserCard } from "~/components/UserCard";

export function meta() {
  return [
    { title: "User - JSONPlaceholder" },
    { name: "description", content: "Let's search and filter some users" },
  ];
}

export default function Home() {
  return (
    <main className="w-full sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
      <section className="py-8 px-4 grid grid-cols-1 gap-4">
        <UserCard
          title="Nicholas Runolfsdottir V"
          description="Romaguera-Crona | hildegard.org"
          email="someone@gmail.com"
          phone="1-770-736-8031 x56442"
          location="Edinburgh"
        />
        <UserCard
          title="Leanne Graham"
          description="Romaguera-Crona | hildegard.org"
          email="someone@gmail.com"
          phone="+8442 48210 48"
          location="Edinburgh"
        />
        <UserCard
          title="Leanne Graham"
          description="Robel-Corkery | kale.biz"
          email="someone@gmail.com"
          phone="1-770-736-8031 x56442"
          location="Gwenborough"
        />
        <UserCard
          title="Nicholas Runolfsdottir V"
          description="Romaguera-Crona | hildegard.org"
          email="someone@gmail.com"
          phone="+8442 48210 48"
          location="Edinburgh"
        />
      </section>
    </main >
  );
}
