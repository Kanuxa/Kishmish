const Loading = () => (
  <div className="fixed inset-0 backdrop-blur-md flex justify-center items-center z-100">
    <div className="text-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-950 mx-auto mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

export default Loading;
