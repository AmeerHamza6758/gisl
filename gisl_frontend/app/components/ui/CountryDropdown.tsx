"use client";

import { COUNTRIES } from "@/lib/countries";
import { GlobeIcon } from "../contact/icons";
import { Dropdown, type DropdownProps } from "./Dropdown";

const COUNTRY_OPTIONS = COUNTRIES.map((c) => ({ value: c.code, label: c.name }));

export type CountryDropdownProps = Omit<DropdownProps, "options" | "searchable">;

export function CountryDropdown({
  label = "Country",
  placeholder = "Select your country",
  leftIcon = <GlobeIcon className="text-[#6B7280]" />,
  ...props
}: CountryDropdownProps) {
  return (
    <Dropdown
      {...props}
      label={label}
      placeholder={placeholder}
      leftIcon={leftIcon}
      options={COUNTRY_OPTIONS}
      searchable
    />
  );
}

export default CountryDropdown;
