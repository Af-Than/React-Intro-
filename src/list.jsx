function List() {
  const foods = [
    { id: 1, name: "Pizza",  emoji: "🍕", calories: 285 },
    { id: 2, name: "Burger", emoji: "🍔", calories: 354 },
    { id: 3, name: "Salad",  emoji: "🥗", calories: 120 },
    { id: 4, name: "Sushi",  emoji: "🍣", calories: 200 },
    { id: 5, name: "Pasta",  emoji: "🍝", calories: 310 },
  ];

  return (
    <div>
      <h2>Food Menu</h2>
      <ul>
        {foods.map((food) => (
          <li key={food.id}>
            {food.emoji} {food.name} — {food.calories} cal
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;