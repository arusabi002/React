import { Outlet } from 'react-router-dom';

function UserLayout() {
 return (
   <div>
     <h2>Пользователь</h2>
     <Outlet /> {/* Здесь отображаются вложенные маршруты */}
   </div>
 );
}

export default UserLayout;