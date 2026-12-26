"use client";

import clsx from "clsx";
import { PropsWithClassName } from "@/types/style";

export const BackToTop = ({ className }: PropsWithClassName) => (
    <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={clsx("cursor-pointer", className)}>
        To top
    </button>
);
