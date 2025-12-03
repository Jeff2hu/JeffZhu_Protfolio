import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <div className="bg-gray-950">{children}</div>;
};

export default layout;
