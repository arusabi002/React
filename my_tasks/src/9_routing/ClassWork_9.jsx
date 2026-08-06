// Модуль 9: Маршрутизация с React Router 
// 9.1 Основы React Router
// useNavigate пример есть но я не писала его
// 9.2 Динамические маршруты и параметры

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Users from './pages/Users';
import UserLayout from './pages/UserLayout';
import UserProfile from './pages/UserProfile';
import UserSettings from './pages/UserSettings';


function ClassWork_9() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserLayout />}>
          <Route path="profile" element={<UserProfile />} />
          <Route path="settings" element={<UserSettings />} />
        </Route>

      </Routes>
    </BrowserRouter>

  );


}

export default ClassWork_9;