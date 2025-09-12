import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Safaris from "@/pages/Safaris";
import BudgetSafaris from "@/pages/safari-types/BudgetSafaris";
import CustomSafaris from "@/pages/safari-types/CustomSafaris";
import DayTrips from "@/pages/safari-types/DayTrips";
import CorporateSafaris from "@/pages/safari-types/CorporateSafaris";
import Destinations from "@/pages/Destinations";
import OkavangoDelta from "@/pages/destinations/OkavangoDelta";
import ChobeNationalPark from "@/pages/destinations/ChobeNationalPark";
import MoremiGameReserve from "@/pages/destinations/MoremiGameReserve";
import KhwaiConcession from "@/pages/destinations/KhwaiConcession";
import MakgadikgadiPans from "@/pages/destinations/MakgadikgadiPans";
import CentralKalahari from "@/pages/destinations/CentralKalahari";
import Packages from "@/pages/Packages";
import WhyUs from "@/pages/WhyUs";
import Safety from "@/pages/Safety";
import Sustainability from "@/pages/Sustainability";
import Gallery from "@/pages/Gallery";
import Blog from "@/pages/Blog";
import FAQs from "@/pages/FAQs";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";
import BackToTop from "@/components/BackToTop";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/safaris" component={Safaris} />
      <Route path="/safaris/budget" component={BudgetSafaris} />
      <Route path="/safaris/custom" component={CustomSafaris} />
      <Route path="/safaris/day-trips" component={DayTrips} />
      <Route path="/safaris/corporate" component={CorporateSafaris} />
      <Route path="/destinations" component={Destinations} />
      <Route path="/destinations/okavango-delta" component={OkavangoDelta} />
      <Route path="/destinations/chobe" component={ChobeNationalPark} />
      <Route path="/destinations/moremi" component={MoremiGameReserve} />
      <Route path="/destinations/khwai" component={KhwaiConcession} />
      <Route path="/destinations/makgadikgadi" component={MakgadikgadiPans} />
      <Route path="/destinations/central-kalahari" component={CentralKalahari} />
      <Route path="/packages" component={Packages} />
      <Route path="/why-us" component={WhyUs} />
      <Route path="/safety" component={Safety} />
      <Route path="/sustainability" component={Sustainability} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/blog" component={Blog} />
      <Route path="/faqs" component={FAQs} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Layout>
          <Router />
          <BackToTop />
          <Toaster />
        </Layout>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
