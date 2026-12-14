import { Routes, Route } from "react-router-dom"
import { PostProvider } from "./context/PostContext"
import { UserProvider } from "./context/userContext"
import { useTheme } from "./context/ThemeContext"

import Header from "./components/Header"
import Home from "./pages/Home"
import Profile from "./pages/Profile"
import Settings from "./pages/Settings"
import About from "./pages/About"
import WeatherPsge from "./pages/WeatherPage"
import CurrencyPage from "./pages/CurrencyPage"

function App() {
  const { theme } = useTheme();

  return (
    <UserProvider>
      <div className={`app theme-${theme}`}>
        <Header />
        <main>
          <PostProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/about" element={<About />} />
              <Route path="/weather" element={<WeatherPsge />} />
              <Route path="/currency" element={<CurrencyPage />} />
            </Routes>
          </PostProvider>
        </main>
      </div>
    </UserProvider>
  )
}

export default App