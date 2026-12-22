import React from "react";

/** Orange title band shared by the inner pages; `art` hangs over its lower edge. */
const PageHead = ({ title, children, art }) => (
  <header className="relative bg-flame text-white">
    <div className="wrap relative flex min-h-[17rem] flex-col justify-end pb-10 pt-12 md:min-h-[24rem] md:pb-14">
      <h1 className="title-xl relative z-10">{title}</h1>
      <p className="relative z-10 mt-6 max-w-[34rem] pr-[32%] text-lg font-medium leading-snug sm:pr-0 md:text-xl">
        {children}
      </p>
      {art}
    </div>
  </header>
);

export default PageHead;
