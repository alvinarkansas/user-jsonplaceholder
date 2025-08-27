import { Mail, MapPin, Phone } from 'lucide-react'

type Props = {
  title: string;
  description: string;
  email: string;
  phone: string;
  location: string;
}

export const UserCard = ({ description, email, location, phone, title }: Props) => {
  return (
    <div className="relative rounded-xl border border-primary group flex flex-col">
      <div className="flex flex-col gap-2 items-start rounded-t-xl border-b border-primary bg-ntrl-300 p-3 grow">
        <p className="font-medium overflow-ellipsis grow">
          {title}
        </p>
        <p className="text-xs text-primary line-clamp-2">
          {description}
        </p>
      </div>

      <div className="py-2 px-3 flex justify-end gap-2 bg-primary rounded-b-xl">
        <div className="flex items-center gap-1.5">
          <Mail color="black" size={12} />
          <span className="text-xs text-ntrl-300">
            {email}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Phone color="black" size={12} />
          <span className="text-xs text-ntrl-300">
            {phone}
          </span>
        </div>
      </div>

      <div className="absolute top-0 right-0 rounded-tr-xl rounded-bl-xl px-3 py-0.5 text-xs bg-primary ring-1 ring-inset ring-primary text-ntrl-300 flex items-center gap-x-2">
        <MapPin size={12} />
        <span>{location}</span>
      </div>
    </div>
  )
}
