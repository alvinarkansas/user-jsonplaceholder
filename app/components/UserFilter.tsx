import { Button, Form, Input, Select } from "antd";
import { useEffect } from "react";
import type { FilterForm, User } from "~/types";
import { filterUsers } from "~/utils";

type Props = {
  data: User[] | undefined;
  onFilter: (users: User[]) => void;
}

export const UserFilter = ({ data, onFilter }: Props) => {
  const [form] = Form.useForm<FilterForm>();
  const searchValue = Form.useWatch("search", form)
  const cityValue = Form.useWatch("city", form)
  const companyValue = Form.useWatch("company", form)


  const cityOptions = (data ?? []).map(user => {
    return { value: user.address.city, label: user.address.city }
  })
  const companyOptions = (data ?? []).map(user => {
    return { value: user.company.name, label: user.company.name }
  })

  useEffect(() => {
    const filtered = filterUsers({ users: data, cityValue, companyValue, searchValue })
    onFilter(filtered)
  }, [searchValue, cityValue, companyValue])

  return (
    <Form form={form} className="px-4 py-4 sm:py-4 grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-2 md:sticky md:top-0 z-10 bg-gray-950 border-b border-b-primary" layout="vertical">
      <Form.Item name="search" label="Search" className="mb-0">
        <Input.Search allowClear placeholder="Type keywords" disabled={!data} />
      </Form.Item>
      <Form.Item name="city" label="City" className="mb-0">
        <Select
          allowClear
          options={cityOptions}
          placeholder="Select city"
          disabled={!data}
        />
      </Form.Item>
      <Form.Item name="company" label="Company" className="mb-0">
        <Select
          allowClear
          options={companyOptions}
          placeholder="Select company"
          disabled={!data}
        />
      </Form.Item>
      <div className="flex justify-end items-end">
        <Button
          htmlType="button"
          disabled={!data}
          onClick={() => {
            form.resetFields()
          }}
        >
          Clear Filter
        </Button>
      </div>
    </Form>
  )
}
