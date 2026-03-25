import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Dashboard } from "./components/Dashboard";
import { MarketPrices } from "./components/MarketPrices";
import { Products } from "./components/Products";
import { Transportation } from "./components/Transportation";
import { Weather } from "./components/Weather";
import { Specialists } from "./components/Specialists";
import { PlantGuide } from "./components/PlantGuide";
import { SellOnline } from "./components/SellOnline";
import { BuyerConnect } from "./components/BuyerConnect";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "market-prices", Component: MarketPrices },
      { path: "products", Component: Products },
      { path: "transportation", Component: Transportation },
      { path: "weather", Component: Weather },
      { path: "specialists", Component: Specialists },
      { path: "plant-guide", Component: PlantGuide },
      { path: "sell-online", Component: SellOnline },
      { path: "buyer-connect", Component: BuyerConnect },
      { path: "*", Component: NotFound },
    ],
  },
]);
