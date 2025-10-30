import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProfileForm from "./pages/ProfileForm";

function App() {
  return (
    <Router>
      <Header />
      <div className="pt-20 pb-16 min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<ProfileForm />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
