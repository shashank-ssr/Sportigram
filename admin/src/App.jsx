import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import AdminNavbar from "./components/navbar/AddminNavbar";
import Cricket from "./Pages/catogry/Cricket/Cricket";
import Football from "./Pages/catogry/Football/Football";
import Olympics from "./Pages/catogry/Olympics/Olympics";
import Badminton from "./Pages/catogry/Badminton/Badminton";
import Hockey from "./Pages/catogry/Hockey/Hockey";
import Basketball from "./Pages/catogry/Basketball/Basketball";
import Tennis from "./Pages/catogry/Tennis/Tennis";
import Volleyball from "./Pages/catogry/Volleyball/Volleyball";
import Wrestling from "./Pages/catogry/Wrestling/Wrestling";
import Boxing from "./Pages/catogry/Boxing/Boxing";
import Athletics from "./Pages/catogry/Athletics/Athletics";
import Swimming from "./Pages/catogry/Swimming/Swimming";
import Archery from "./Pages/catogry/Archery/Archery";
import Formula1 from "./Pages/catogry/Formula1/Formula1";
import MotoGP from "./Pages/catogry/MotoGP/MotoGP";
import Kabaddi from "./Pages/catogry/Kabaddi/Kabaddi";

function App() {
  return (
    <BrowserRouter>
      <AdminNavbar />
      <Home />
      <Routes>
        <Route path="/cricket" element={<Cricket />} />
        <Route path="/football" element={<Football />} />
        <Route path="/olympics" element={<Olympics />} />
        <Route path="/badminton" element={<Badminton />} />
        <Route path="/hockey" element={<Hockey />} />
        <Route path="/basketball" element={<Basketball />} />
        <Route path="/tennis" element={<Tennis />} />
        <Route path="/volleyball" element={<Volleyball />} />
        <Route path="/wrestling" element={<Wrestling />} />
        <Route path="/boxing" element={<Boxing />} />
        <Route path="/athletics" element={<Athletics />} />
        <Route path="/swimming" element={<Swimming />} />
        <Route path="/archery" element={<Archery />} />
        <Route path="/formula1" element={<Formula1 />} />
        <Route path="/motogp" element={<MotoGP />} />
        <Route path="/kabaddi" element={<Kabaddi />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;