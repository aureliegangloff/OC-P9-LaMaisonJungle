import { useState } from "react";
import { plantList } from "../datas/plantList";
import PlantItem from "./ui/PlantItem";
import Categories from "./Categories";
import "../styles/ShoppingList.css";
import type { CartItem, Plant } from "lmj";

interface ShoppingListProps {
  addToCart: (item: CartItem) => void;
}

function ShoppingList({ addToCart }: ShoppingListProps) {
  const [activeCategory, setActiveCategory] = useState("");
  const categories = plantList.reduce<string[]>(
    (acc, plant: { category: string }) =>
      acc.includes(plant.category) ? acc : acc.concat(plant.category),
    [],
  );

  const handleAddToCart = (plant: Plant) => {
    addToCart({ ...plant, amount: 1 });
  };

  return (
    <div className="lmj-shopping-list">
      <Categories
        categories={categories}
        setActiveCategory={setActiveCategory}
        activeCategory={activeCategory}
      />

      <ul className="lmj-plant-list">
        {plantList.map((plant) =>
          !activeCategory || activeCategory === plant.category ? (
            <li key={plant.id}>
              <PlantItem
                id={plant.id}
                cover={plant.cover}
                name={plant.name}
                water={plant.water}
                light={plant.light}
                price={plant.price}
                category={plant.category}
                description={plant.description}
                onAddToCart={() => handleAddToCart(plant)}
              />
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
}

export default ShoppingList;
