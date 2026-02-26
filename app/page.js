import CatSlider from "@/components/CatSlider";
import HomeSlider from "@/components/HomeSlider";
import PopularProducts from "@/components/PopularProducts";

export default function Home() {
  return (
    <>
      <div className="sliderWrapper bg=[#fafafa] py-5">
        <HomeSlider />
        <CatSlider />
        <PopularProducts />
      </div>
    </>
  );
}
