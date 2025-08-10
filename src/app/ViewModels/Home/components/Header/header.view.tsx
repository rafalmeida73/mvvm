import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { HeaderProps } from ".";
import LogoImage from "../../../../../assets/Logo.png";
import { useHeaderModel } from "./header.model";
import { styles } from "./styles";

interface Props extends HeaderProps {
  model: ReturnType<typeof useHeaderModel>;
}

export const HeaderView = ({
  model,
  handleCategory,
  selectedCategory,
}: Props) => {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <View>
            <Image
              source={LogoImage}
              style={{
                width: 124,
                height: 24,
              }}
            />
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 24 }}>
              Faça seu pedido
            </Text>
          </View>
        </View>
        <View style={styles.borderBottom} />
      </View>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        horizontal
        style={styles.categoryCotainer}
      >
        {model?.categories?.map((categoty) => (
          <TouchableOpacity
            onPress={() => handleCategory(categoty)}
            style={{
              ...styles.category,
              ...(selectedCategory === categoty && {
                borderColor: "#BEF264",
                borderWidth: 1,
              }),
            }}
            key={categoty}
          >
            <Text style={styles.categoryText}>{categoty}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
};
