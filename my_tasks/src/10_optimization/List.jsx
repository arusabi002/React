import React from "react";

function List({ items }) {
    // console.log('List rendered (без useMemo)');
    // const sortedItems = items.sort(); // каждый рендер — пересортировка

    console.log('List rendered (с useMemo)');
    const sortedItems = React.useMemo(() => {
        console.log('Сортировка массива');
        return [...items].sort();
    }, [items]);


    return (
        <ul>
            {sortedItems.map(item => <li key={item}>{item}</li>)}
        </ul>
    );
}
export default List;