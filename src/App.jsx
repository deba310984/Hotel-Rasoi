import { Routes, Route, useOutletContext } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Kitchen from "./pages/Kitchen";
import AfterDark from "./pages/AfterDark";
import Cafe from "./pages/Cafe";
import Functions from "./pages/Functions";
import Visit from "./pages/Visit";
import NotFound from "./pages/NotFound";

/** Home needs to know which way the light switch is set. */
function HomeRoute() {
  const { isNight } = useOutletContext();
  return <Home isNight={isNight} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomeRoute />} />
        <Route path="/kitchen" element={<Kitchen />} />
        <Route path="/after-dark" element={<AfterDark />} />
        <Route path="/cafe" element={<Cafe />} />
        <Route path="/functions" element={<Functions />} />
        <Route path="/visit" element={<Visit />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
