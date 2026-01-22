const RestaurantCard = ({ resData }) => {
  // MongoDB sends flat fields (not inside info)
  const { imageUrl, name, cuisines, avgRating, costForTwo } = resData;

  return (
    <div className="m-5 p-5 w-[260px] bg-gray-100 rounded-lg shadow-lg hover:bg-gray-200 transition duration-300 ease-in-out transform hover:scale-105">
      
      {imageUrl && (
        <img
          className="w-full h-40 rounded-lg object-cover"
          alt={name}
          src={imageUrl}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      )}

      <h4 className="font-bold py-4 text-base">{name}</h4>

      <h4 className="text-gray-600 text-base">
        {cuisines?.join(", ")}
      </h4>

      <h4 className="text-gray-600 text-base">{avgRating} ⭐</h4>

      <h4 className="text-gray-600 font-semibold text-base">
        {costForTwo}
      </h4>

    </div>
  );
};

export default RestaurantCard;
