const RestaurantCategory = ({ data, showItems, setShowIndex, renderItem }) => {

  // items array coming from backend
  const items = data?.items || [];

  const handleClick = () => {
    setShowIndex();
  };

  return (
    <div>
      <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4 rounded-md">

        {/* Category Header */}
        <div className="flex justify-between cursor-pointer" onClick={handleClick}>
          <span className="font-bold text-lg">
            {data.title} ({items.length})
          </span>
          <span>⬇️</span>
        </div>

        {/* Render items only when accordion is open */}
        {showItems && (
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item._id}>
                {/* Use custom renderItem if provided */}
                {renderItem ? renderItem(item) : <p>{item.name}</p>}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default RestaurantCategory;
