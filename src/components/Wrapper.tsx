import React from "react";
import Navbar from "./Navbar";

const Wrapper: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div className="h-full">
      <Navbar />
      {children}
    </div>
  );
};

export default Wrapper;
