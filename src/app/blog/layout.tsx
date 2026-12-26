import { PropsWithChildren } from "react";
import { BackToTop } from "@/components/shared/top/backToTop";
import { Socials } from "@/components/socials/Socials";

export default function BlogLayout({ children }: PropsWithChildren) {
    return (
        <>
            {children}
            <footer className="pb-8 flex justify-between">
                <Socials.Internal />
                <BackToTop />
            </footer>
        </>
    );
}
