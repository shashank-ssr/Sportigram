import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./componnets/navbar/Navbar";
 import Home from "./pages/Home";
// import Olympics from "./pages/catogry/Olympics/Olympics";
import Cricket from "./pages/catogry/Cricket/Cricket";
 import Football from "./pages/catogry/Football/Football";
// import Badminton from "./pages/catogry/Badminton/Badminton";
// import Hockey from "./pages/catogry/Hockey/Hockey";
// import Basketball from "./pages/catogry/Basketball/Basketball";
// import Tennis from "./pages/catogry/Tennis/Tennis";
// import Volleyball from "./pages/catogry/Volleyball/Volleyball";
// import Wrestling from "./pages/catogry/Wrestling/Wrestling";
// import Boxing from "./pages/catogry/Boxing/Boxing";
// import Athletics from "./pages/catogry/Athletics/Athletics";
// import Swimming from "./pages/catogry/Swimming/Swimming";
// import Archery from "./pages/catogry/Archery/Archery";
// import Formula1 from "./pages/catogry/Formula1/Formula1";
// import MotoGP from "./pages/catogry/MotoGP/MotoGP";
// import Kabaddi from "./pages/catogry/Kabaddi/Kabaddi";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
{/* 
        <Route path="/olympics" element={<Olympics />} /> */}
        <Route path="/cricket" element={<Cricket />} />
        <Route path="/football" element={<Football />} />
        {/*<Route path="/badminton" element={<Badminton />} />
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
        <Route path="/kabaddi" element={<Kabaddi />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;