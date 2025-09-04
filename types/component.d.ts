import { StaticImport } from "./global";
import { ButtonHTMLAttributes } from "react";

type ContainerProps = {
  children: ReactNode;
  containerStyles?: StyleSheet;
};


type SetTableDataProps = {
  data: any;
  pageSize: number;
  pageIndex: number;
};

type FetchDataProps = {
  pageSize: number;
  pageIndex: number;
};