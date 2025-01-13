import ServiceComponent from "../components/ServiceComponent/ServiceComponet";
import CategorySection from "../components/CategorySection/CategorySection";
import MainBanner from "../components/MainBanner/MainBanner";
import LatestProductSection from "../components/LatestProductSection/LatestProductSection";

function Home() {
  return (
    <main>
      <MainBanner/>
      <CategorySection/>
      <LatestProductSection/>
      <ServiceComponent/>
    </main>
  );
}

export default Home;