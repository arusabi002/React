import PropTypes from "prop-types";

function Greeting({isLoggedIn}) {
    // Условный рендеринг
    // Можно через тернарный оператор
    if(isLoggedIn) {
        return <h1>Welcome to the family, son</h1>;
    }
    return <h1>Пожалуйста, войдите в систему)</h1>;
}

Greeting.propTypes = {
    isLoggedIn: PropTypes.bool.isRequired,
};

export default Greeting;