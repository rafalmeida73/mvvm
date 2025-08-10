import { useHeaderModel } from "./header.model";
import { HeaderView } from "./header.view";

export interface HeaderProps {
  handleCategory: (category: string) => void;
  selectedCategory?: string;
}

export const Header = (params: HeaderProps) => {
  const data = useHeaderModel();

  return <HeaderView model={data} {...params} />;
};
