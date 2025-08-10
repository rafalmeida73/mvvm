import { useHomeModel } from "./ViewModels/Home/home.model";
import { HomeView } from "./ViewModels/Home/home.view";

const Home = () => {
  const data = useHomeModel();

  return <HomeView {...data} />;
};

export default Home;
