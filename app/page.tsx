
import BannerSection from "./components/common/Home-components/BannerSection";
import Image from "next/image";
import Card from "./components/common/Home-components/Card";
import Pricing from "./components/common/Home-components/Pricing";

export default function Home() {
  return (
    <div >
       
       <BannerSection/>
       <Card/>
       <Pricing/>

    </div>
  );
}
