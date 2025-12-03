const LoadingScreen = () => {
  console.log("LoadingScreen");
  return (
    <div className="absolute top-0 left-0 w-full h-full z-[60] bg-black flex items-center justify-center">
      <div className="text-light-blue font-mono text-xl animate-pulse">
        SYSTEM INITIALIZING...
      </div>
    </div>
  );
};

export default LoadingScreen;
