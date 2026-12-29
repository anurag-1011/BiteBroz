const Shimmer = () => {
  return (
    <div className="flex flex-wrap justify-center" role="status" aria-label="Loading">
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className="m-5 w-[260px] h-80 bg-gray-200 rounded-lg animate-pulse"></div>
      ))}
    </div>
  );
};

export default Shimmer;
