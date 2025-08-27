import { useQuery } from "@tanstack/react-query";
import { Button, Divider, Empty, Form, Input, Select, Skeleton } from "antd";
import { useEffect, useState } from "react";
import { UserCard } from "~/components/UserCard";
import type { FilterForm, User } from "~/types";
import { filterUsers } from "~/utils";

export function meta() {
  return [
    { title: "User - JSONPlaceholder" },
    { name: "description", content: "Let's search and filter some users" },
  ];
}

export default function Home() {
  const [users, setUsers] = useState<User[] | undefined>(undefined);
  const { data, isLoading } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const result = await response.json();
      return result;
    },
  })

  const cityOptions = (data ?? []).map(user => {
    return { value: user.address.city, label: user.address.city }
  })
  const companyOptions = (data ?? []).map(user => {
    return { value: user.company.name, label: user.company.name }
  })

  const [form] = Form.useForm<FilterForm>();
  const searchValue = Form.useWatch("search", form)
  const cityValue = Form.useWatch("city", form)
  const companyValue = Form.useWatch("company", form)

  useEffect(() => {
    setUsers(data)
  }, [data])

  useEffect(() => {
    const filtered = filterUsers({ users: data, cityValue, companyValue, searchValue })
    setUsers(filtered)
  }, [searchValue, cityValue, companyValue])

  return (
    <main className="w-full sm:max-w-sm md:max-w-xl xl:max-w-2xl mx-auto relative">
      <Form form={form} className="px-4 py-4 sm:py-4 grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-2 sticky top-0 z-10 bg-gray-950 border-b border-b-primary" layout="vertical">
        <Form.Item name="search" label="Search" className="mb-0">
          <Input.Search allowClear placeholder="Type keywords" />
        </Form.Item>
        <Form.Item name="city" label="City" className="mb-0">
          <Select
            allowClear
            options={cityOptions}
            placeholder="Select city"
          />
        </Form.Item>
        <Form.Item name="company" label="Company" className="mb-0">
          <Select
            allowClear
            options={companyOptions}
            placeholder="Select company"
          />
        </Form.Item>
        <div className="flex justify-end items-end">
          <Button
            htmlType="button"
            onClick={() => {
              form.resetFields()
            }}
          >
            Clear Filter
          </Button>
        </div>
      </Form>

      <section className="mt-4 px-4 pb-4 grid grid-cols-1 gap-4">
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
        ) : (users && users.length < 1) ?
          <Empty description="No entries found" />
          : (users ?? []).map(user => {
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
    </main>
  )
}
