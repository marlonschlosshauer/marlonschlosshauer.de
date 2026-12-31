import { FC, PropsWithChildren } from "react";
import { Chain } from "@/icons/Chain";
import clsx from "clsx";
import { extractText } from "@/lib/dom";
import { PropsWithClassName } from "@/types/style";
import { slugify } from "@/lib/slug";

export const Anchor: FC<PropsWithChildren<PropsWithClassName>> = ({ className, children }) => {
    const id = slugify(extractText(children));

    return (
        <a
            id={id}
            href={`#${id}`}
            className={clsx(
                "inline-flex flex-row items-center gap-1 group scroll-mt-[2lh]",
                className
            )}>
            <div>{children}</div>
            <Chain
                className="w-[0.5lh] h-[0.5lh] text-white-alt opacity-0 group-hover:opacity-100 transition-opacity"
                aria-hidden
            />
        </a>
    );
};
