import React from "react";

const Navbar = () => {
  return (
    <div className="h-16 border-b border-slate-300">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-8">
        <div className="text-xl font-bold">SkillsSync</div>
        <nav aria-label="Main navigation">
          <ul className="flex gap-8 text-sm text-slate-500">
            <li>Product</li>
            <li>Features</li>
            <li>How it works</li>
            <li>For students</li>
            <li>Pricing</li>
            <li>Resources</li>
          </ul>
        </nav>
        <div className="flex items-center gap-6">
          <div className="text-sm">Sign In</div>
          <div>
            <button className="h-10 w-32 rounded-md bg-[#5048e4] text-sm text-white">
              Get started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
