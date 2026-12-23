"use client";

import dynamic from "next/dynamic";

// The PDF library works only in the browser.
export default dynamic(() => import("./pdf-export"), { ssr: false });
