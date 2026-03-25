import React from "react";
import Banner from "../components/Banner";
import CoinTable from "../components/CoinTable";
import TrendingCoins from "../components/TrendingCoins";
import EducationSection from "../components/EducationSection";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div>
      <Banner />
      <TrendingCoins />
      <CoinTable />
      <EducationSection />
      <Footer />
    </div>
  );
};

export default HomePage;
