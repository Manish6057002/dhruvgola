
"use client";
import { animationCreate } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";

const CopyLayout = ({ children }: { children: ReactNode }) => {
  const pathName = usePathname();

  useEffect(() => {
    // Dark mode is now the default
    // Only remove dark class for specific light mode paths if needed
    const isLight = false; // Set to true for specific paths that should be light mode

    // Only manipulate body class if it's different from what's expected
    // This prevents hydration mismatches since body already has "dark" class from server
    if (isLight && document.body.classList.contains("dark")) {
      document.body.classList.remove("dark");
    } else if (!isLight && !document.body.classList.contains("dark")) {
      document.body.classList.add("dark");
    }
  }, [pathName]); 

  useEffect(() => {
    if (pathName) {
      animationCreate();
    }
  }, [pathName]);

  return <>{children}</>;
};

export default CopyLayout;




