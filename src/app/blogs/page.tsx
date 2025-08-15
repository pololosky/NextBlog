import MyBlogs from "@/components/MyBlogs";
import Wrapper from "@/components/Wrapper";
import React from "react";

const page = () => {
  return (
    <Wrapper>
      <div className="p-3">
        <div>page</div>
        <div>
          <MyBlogs />
        </div>
      </div>
    </Wrapper>
  );
};

export default page;
