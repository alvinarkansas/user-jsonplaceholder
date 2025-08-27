import type { User } from "./types";

type FilterUsersProps = {
  users: User[] | undefined;
  searchValue: string | undefined;
  cityValue: string | undefined;
  companyValue: string | undefined;
};

export const filterUsers = ({
  users,
  searchValue,
  cityValue,
  companyValue,
}: FilterUsersProps) => {
  return (users ?? []).filter((user) => {
    const {
      name,
      address: { city },
      company: { name: company },
    } = user;

    if (searchValue && cityValue && companyValue) {
      return (
        name.toLowerCase().includes(searchValue.toLowerCase()) &&
        city === cityValue &&
        company === companyValue
      );
    }

    if (searchValue && cityValue) {
      return (
        name.toLowerCase().includes(searchValue.toLowerCase()) &&
        city === cityValue
      );
    }

    if (cityValue && companyValue) {
      return city === cityValue && company === companyValue;
    }

    if (companyValue && searchValue) {
      return (
        company === companyValue &&
        name.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    if (searchValue) {
      return name.toLowerCase().includes(searchValue.toLowerCase());
    }

    if (cityValue) {
      return city === cityValue;
    }

    if (companyValue) {
      return company === companyValue;
    }

    return user;
  });
};
