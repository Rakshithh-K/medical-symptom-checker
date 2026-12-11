import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import History from "./pages/History";
import ExploreDiseases from "./pages/ExploreDiseases";
import DiseaseDetails from "./pages/DiseaseDetails";

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/history" element={<History />} />

                <Route
                    path="/diseases"
                    element={<ExploreDiseases />}
                />

                <Route
                    path="/diseases/:name"
                    element={<DiseaseDetails />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;