import { getProducts } from "@/src/shared/services/products.service";
import { formatProductsToSections } from "@/src/shared/utils/product.utils";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useState } from "react";

export const useHomeModel = () => {
  const [categorySelected, setCategorySelected] = useState<string | undefined>(
    undefined
  );

  const { data, fetchNextPage, isFetching, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["products", categorySelected],
      queryFn: ({ pageParam }) =>
        getProducts({
          page: pageParam || 1,
          perPage: 5,
          category: categorySelected,
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage, _allPages, lastPageParam) => {
        if (!lastPage || lastPageParam >= lastPage.totalPages) {
          return undefined;
        }
        return lastPageParam + 1;
      },
    });

  const products = data?.pages.flatMap((page) => page.items) || [];

  const handleSelectCategory = (category: string) => {
    if (category === categorySelected) {
      setCategorySelected(undefined);
      return;
    }

    setCategorySelected(category);
  };

  return {
    data,
    products: formatProductsToSections(products),
    fetchNextPage,
    isFetching,
    hasNextPage,
    isFetchingNextPage,
    handleSelectCategory,
    categorySelected,
  };
};
