"use client";

type Props = {
  groupedItems: { [key: string]: string[] };
  onClickSelectedItem?: (name: string) => void;
  className?: string;
};

export default function GroupListItems({
  groupedItems,
  onClickSelectedItem,
  className,
}: Readonly<Props>) {
  return (
    <div
      className={
        "flex flex-row flex-1 p-4 gap-x-2" + (className ? ` ${className}` : "")
      }
    >
      {Object.entries(groupedItems).map(([type, names]) => (
        <div key={type} className="w-1/2 p-2 border">
          <h2 className="py-2 font-bold text-center text-gray-700 bg-gray-200 text-md">
            {type}
          </h2>
          <ul className="flex flex-col mt-2 gap-y-2">
            {names.map((name) => (
              <button
                key={name}
                type="button"
                className="px-2 py-1 text-left text-gray-500 border rounded"
                onClick={() => onClickSelectedItem?.(name)}
              >
                {name}
              </button>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
