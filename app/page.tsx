"use client";

import { useEffect, useMemo, useRef, useState } from "react";
// components
import GroupListItems from "./components/group-list-items";

const items = [
  {
    type: "Fruit",
    name: "Apple",
  },
  {
    type: "Vegetable",
    name: "Broccoli",
  },
  {
    type: "Vegetable",
    name: "Mushroom",
  },
  {
    type: "Fruit",
    name: "Banana",
  },
  {
    type: "Vegetable",
    name: "Tomato",
  },
  {
    type: "Fruit",
    name: "Orange",
  },
  {
    type: "Fruit",
    name: "Mango",
  },
  {
    type: "Fruit",
    name: "Pineapple",
  },
  {
    type: "Vegetable",
    name: "Cucumber",
  },
  {
    type: "Fruit",
    name: "Watermelon",
  },
  {
    type: "Vegetable",
    name: "Carrot",
  },
];

const timeoutDuration = 5000; // 5 seconds

export default function Home() {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const timeoutsRef = useRef<{ [key: string]: NodeJS.Timeout }>({});

  const groupedItems = items.reduce(
    (acc, item) => {
      if (!acc[item.type]) {
        acc[item.type] = [];
      }
      acc[item.type].push(item.name);
      return acc;
    },
    {} as { [key: string]: string[] },
  );

  // * Convert groupedItems to the format expected by GroupListItems
  const formattedGroupedItems = useMemo(() => {
    return Object.entries(groupedItems).reduce(
      (acc, [type, names]) => {
        acc[type] = names.filter((name) => selectedItems.includes(name));
        return acc;
      },
      {} as { [key: string]: string[] },
    );
  }, [groupedItems, selectedItems]);

  const onClickItem = (itemName: string) => {
    setSelectedItems((prev) => {
      if (prev.includes(itemName)) {
        return prev.filter((name) => name !== itemName);
      }
      return [...prev, itemName];
    });
  };
  const onClickSelectedItem = (itemName: string) => {
    if (timeoutsRef.current[itemName]) {
      clearTimeout(timeoutsRef.current[itemName]);
      delete timeoutsRef.current[itemName];
    }
    setSelectedItems((prev) => prev.filter((name) => name !== itemName));
  };

  const removeItem = (itemName: string) => {
    setSelectedItems((prev) => prev.filter((name) => name !== itemName));
    if (timeoutsRef.current[itemName]) {
      delete timeoutsRef.current[itemName];
    }
  };

  useEffect(() => {
    for (const itemName of selectedItems) {
      if (!timeoutsRef.current[itemName]) {
        timeoutsRef.current[itemName] = setTimeout(() => {
          removeItem(itemName);
        }, timeoutDuration);
      }
    }

    return () => {
      for (const timeout of Object.values(timeoutsRef.current)) {
        clearTimeout(timeout);
      }
      timeoutsRef.current = {};
    };
  }, [selectedItems]);

  return (
    <div className="container p-4 mx-auto">
      <div className="flex overflow-hidden bg-white rounded-lg shadow-md gap-x-4">
        {/* list of items */}
        <div className="w-1/3 p-4">
          {items
            .filter((item) => !selectedItems.includes(item.name))
            .map((item) => (
              <button
                key={item.name}
                type="button"
                className="w-full px-2 py-1 mb-2 text-left border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                onClick={() => onClickItem(item.name)}
              >
                <span className="text-sm font-semibold text-gray-400">
                  {item.name}
                </span>
              </button>
            ))}
        </div>

        {/* selected items */}
        <GroupListItems
          groupedItems={formattedGroupedItems}
          onClickSelectedItem={onClickSelectedItem}
        />
      </div>
    </div>
  );
}
