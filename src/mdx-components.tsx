import { Anchor } from "./components/shared/anchor/Anchor";
import { ComponentPropsWithoutRef } from "react";
import { highlight } from "sugar-high";
import { Link } from "./components/shared/link/Link";
import type { MDXComponents } from "mdx/types";

type HeadingProps = ComponentPropsWithoutRef<"h1">;
type ParagraphProps = ComponentPropsWithoutRef<"p">;
type ListProps = ComponentPropsWithoutRef<"ul">;
type AnchorProps = ComponentPropsWithoutRef<"a">;
type CodeProps = ComponentPropsWithoutRef<"code">;
type BlockquoteProps = ComponentPropsWithoutRef<"blockquote">;

const components: MDXComponents = {
    // oxlint-disable-next-line jsx-a11y/heading-has-content -- content comes via spread props
    h1: (props: HeadingProps) => <h1 className="font-semibold mb-8 text-2xl" {...props} />,
    h2: (props: HeadingProps) => (
        <Anchor className="mt-8 my-3">
            {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- content comes via spread props */}
            <h2 className="font-semibold text-xl" {...props} />
        </Anchor>
    ),
    h3: (props: HeadingProps) => (
        <Anchor className="my-2">
            {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- content comes via spread props */}
            <h3 className="font-semibold text-md" {...props} />
        </Anchor>
    ),
    h4: (props: HeadingProps) => (
        <Anchor>
            {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- content comes via spread props */}
            <h4 className="font-medium text-md" {...props} />
        </Anchor>
    ),
    p: (props: ParagraphProps) => (
        <p className="leading-snug my-6 text-white-alt selection:text-white" {...props} />
    ),
    ul: (props: ListProps) => <ol className={`list-["-"]`} {...props} />,
    ol: (props: ListProps) => <ol className="list-decimal" {...props} />,
    em: (props: ComponentPropsWithoutRef<"em">) => <em className="font-medium" {...props} />,
    strong: (props: ComponentPropsWithoutRef<"strong">) => (
        <strong className="font-medium text-white" {...props} />
    ),
    a: ({ href, children, ...props }: AnchorProps) => {
        if (!href) {
            return children;
        }

        if (href.startsWith("/") || href.startsWith("#")) {
            return (
                <Link href={href} {...props}>
                    {children}
                </Link>
            );
        }

        return (
            <Link href={href} inNewTab {...props}>
                {children}
            </Link>
        );
    },
    code: ({ children, ...props }: CodeProps) => {
        const codeHTML = highlight(children as string);
        return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
    },
    blockquote: ({ children }: BlockquoteProps) => {
        return <blockquote className="blockquote">{children}</blockquote>;
    },
};

export function useMDXComponents(): MDXComponents {
    return components;
}
