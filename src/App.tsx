/* tools */
import { Route, Routes } from "react-router-dom";
import { ColorProvider } from "./Hooks/ColorProvider";
import { ModalProvider } from "./Hooks/ModalProvider";
import { MobileProvider } from "./Hooks/mobileProvider";

/* components */
import { Header } from "./components/Header";
import { Modal } from "./components/Modal/Modal";

/* pages */
import { Home } from "./pages/Home/Home";
import { ModelDetails } from "./pages/ModelDetails/ModelDetails";
import { Exchange } from "./pages/Exchange/Exchange";
import { Testdrive } from "./pages/Testdrive/Testdrive";
import { NotFound } from "./pages/NotFound/NotFound";

/* data */
import { data } from "./data/data";

/* types */
import type { HomeItemProps, ModelProps } from "./@types/model";

// Only items with a slug and details have their own page
const hasDetailPage = (item: HomeItemProps): item is ModelProps =>
  Boolean(item.name && item.slug && item.technicalDescription && item.details);

function App() {
  return (
    <>
      <MobileProvider>
        <ModalProvider>
          <ColorProvider>
            <Header data={data} />
            <Routes>
              <Route path="/" element={<Home data={data} />} />
              {data.items.filter(hasDetailPage).map((item) => (
                <Route
                  key={item.id}
                  path={item.slug}
                  element={<ModelDetails model={item} />}
                />
              ))}
              <Route path="/exchange" element={<Exchange />} />
              <Route path="/testdrive" element={<Testdrive data={data} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Modal data={data} />
          </ColorProvider>
        </ModalProvider>
      </MobileProvider>
    </>
  );
}

export default App;
