import { useParams } from 'react-router-dom';

function UserProfile() {
 const { id } = useParams();

 return <h1>Профиль пользователя #{id}</h1>;
}

export default UserProfile;