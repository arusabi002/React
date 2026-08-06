// Модуль 10: Оптимизация производительности
// 10.1 React.memo и useMemo
// 10.2 useCallback

import React from "react";
import List from "./List";

// 10.1 React.memo и useMemo

// Теперь Child перерисуется только если value изменится.
const Child = React.memo(
  function Child({ value }) {
    console.log("Child rendered");
    return <p>Значение: {value}</p>;
  });

const listItems = ["app", "cat", "banana"]

// 10.2 useCallback

const ChildCall = React.memo(({ onClick }) => {
  console.log("Child rendered");
  return <button onClick={onClick}>Нажми</button>;
});

function ClassWork_10() {

  // 10.1 React.memo и useMemo

  const [count, setCount] = React.useState(0);

  // 10.2 useCallback

 const handleClick = React.useCallback(() => {
   console.log("Clicked");
 }, []);





  return (
    <>
      {/* 10.1 React.memo и useMemo */}
      {/* React.memo */}
      <Child value="Привет" />
      <button onClick={() => setCount(count + 1)}>+1</button>

      {/* useMemo */}
      <List items={listItems} />


      {/* 10.2 useCallback */}
      <ChildCall onClick={handleClick} />
    </>
  );

}

export default ClassWork_10;