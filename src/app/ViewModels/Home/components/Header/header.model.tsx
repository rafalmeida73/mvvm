import { getProductCategories } from "@/src/shared/services/products.service";
import { useQuery } from "@tanstack/react-query";

export const useHeaderModel = () => {
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getProductCategories,
  });

  return {
    categories,
  };
};
