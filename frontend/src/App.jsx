import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import AddEditStudent from "./components/AddEditStudent";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add" element={<AddEditStudent />} />
                <Route path="/edit/:id" element={<AddEditStudent />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
