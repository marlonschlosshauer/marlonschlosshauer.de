import { FC, PropsWithChildren } from "react";
import clsx from "clsx";
import { Link as Link_ } from "../link/Link";
import { LinkProps } from "next/link";
import { PropsWithClassName } from "@/types/style";

export const Link: FC<PropsWithChildren<PropsWithClassName<LinkProps>>> = ({
    children,
    className,
    ...props
}) => (
    <Link_ className={clsx("[grid-area:link]", className)} {...props}>
        {children}
    </Link_>
);
