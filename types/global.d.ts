import { StaticImageData } from "next/image";
interface StaticRequire {
  default: StaticImageData;
}

type StaticImport = StaticRequire | StaticImageData;

type DashboardNavSvgProps = {
  className?: string,
}

type SelectOptionType = {
  label: string,
  value: string,
}

type LinkProps = {
  href: string,
  name: string,
}

type StartDateEndDateObject =  {
  startDate: string | undefined | null,
  endDate: string | undefined | null,
}