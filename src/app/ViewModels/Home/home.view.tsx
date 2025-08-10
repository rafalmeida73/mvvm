import { SectionList, Text } from "react-native";
import { Header } from "./components/Header";
import { ProductItem } from "./components/ProductItem";
import { useHomeModel } from "./home.model";
import { styles } from "./styles";

export const HomeView = ({
  products,
  fetchNextPage,
  isFetching,
  hasNextPage,
  handleSelectCategory,
  categorySelected,
}: ReturnType<typeof useHomeModel>) => {
  return (
    <SectionList
      sections={products || []}
      data={products}
      renderSectionHeader={({ section: { title } }) => (
        <Text
          style={{
            fontSize: 24,
            paddingLeft: 16,
            color: "#fff",
            fontWeight: "bold",
          }}
        >
          {title}
        </Text>
      )}
      renderItem={({ item }) => <ProductItem product={item} />}
      keyExtractor={(item, index) => item.id + index}
      style={styles.container}
      onEndReached={() => {
        if (hasNextPage && !isFetching) {
          fetchNextPage();
        }
      }}
      ListHeaderComponent={
        <Header
          handleCategory={handleSelectCategory}
          selectedCategory={categorySelected}
        />
      }
    />
  );
};
