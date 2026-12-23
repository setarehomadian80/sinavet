import AmazingDealsSlider from "@/features/home/components/AmazingDealsSlider";
import FoodCategoryBanner from "@/features/home/components/FoodCategoryBanner";
import HomeBanner from "@/features/home/components/HomeBanner";
import LatestProducts from "@/features/home/components/LatestProducts";

export default function Home() {
  return (
    <div >
      <HomeBanner />
      <AmazingDealsSlider />
      <FoodCategoryBanner />
      <LatestProducts />
    </div>
  );
}
