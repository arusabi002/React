function CategoryFilter({setSelectedCategory}){
    return(
        <div>
            <button onClick={() => setSelectedCategory('Все')}>Все</button>
            <button onClick={() => setSelectedCategory('Книги')}>Книги</button>
            <button onClick={() => setSelectedCategory('Одежда')}>Одежда</button>
            <button onClick={() => setSelectedCategory('Электроника')}>Электроника</button>
        </div>
    )
}

export default CategoryFilter;