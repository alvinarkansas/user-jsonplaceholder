import { Empty, Skeleton, Typography } from "antd";
import type { User } from "~/types";
import { UserCard } from "./UserCard";

const { Text } = Typography

type Props = {
  data: User[] | undefined;
  isLoading: boolean;
  error: Error | null;
}

export const UserList = ({ data, isLoading, error }: Props) => {
  if (isLoading) {
    return (
      <section className="mt-4 px-4 pb-4 grid grid-cols-1 gap-4">
        {Array.from({ length: 10 }, (_, i) => i).map((_) => {
          return (

            <div key={_} className="relative rounded-xl border border-primary/40 flex flex-col">
              <div className="flex flex-col gap-1.5 items-start rounded-t-xl border-b border-primary/40 bg-ntrl-300 p-3 grow">
                <Skeleton.Button active size="small" style={{ width: 160 }} />
                <Skeleton.Input active size="small" style={{ width: 240 }} />
              </div>
              <div className="py-4 px-3 bg-primary/40 rounded-b-xl" />
              <div className="absolute top-0 right-0 rounded-tr-xl rounded-bl-xl px-8 py-2.5 bg-primary/40 ring-inset ring-primary/40" />
            </div>
          )
        })}
      </section>
    )
  }

  if (error) {
    return (
      <div className="mt-12 grid place-items-center">
        <Empty description="Something went wrong" />
        <Text type="secondary">{error.message}</Text>
      </div>
    )
  }

  if (data && data.length < 1) {
    return (
      <div className="mt-12">
        <Empty description="No entries found" />
      </div>
    )
  }

  return (
    <section className="mt-4 px-4 pb-4 grid grid-cols-1 gap-4">
      {(data ?? []).map(user => {
        return (
          <UserCard
            key={user.id}
            title={user.name}
            description={`${user.company.name} | ${user.website}`}
            email={user.email}
            phone={user.phone}
            location={user.address.city}
          />
        )
      })}
    </section>
  )
}
