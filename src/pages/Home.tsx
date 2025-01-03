import ServiceComponent from "../components/ServiceComponent/ServiceComponet";
import CategorySection from "../components/CategorySection/CategorySection";
import MainBanner from "../components/MainBanner/MainBanner";

function Home() {
  return (
    <main>
      <MainBanner/>
      <CategorySection/>
      {/* <LatestProductSection/> */}
      <ServiceComponent/>
    </main>
  );
}

export default Home;