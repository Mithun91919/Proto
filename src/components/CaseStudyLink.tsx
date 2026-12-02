"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { chooseCaseStudyView, type CaseStudyView } from "@/components/caseStudyView";

type CaseStudyLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  slug: string;
  /** The view the case study opens in. Left out, the reader's remembered view applies. */
  view?: CaseStudyView;
};

/** A link to a case study that opens it as the full page or as its summary. */
export function CaseStudyLink({ slug, view, onClick, ...rest }: CaseStudyLinkProps) {
  return (
    <Link
      href={`/work/${slug}`}
      onClick={(event) => {
        if (view) chooseCaseStudyView(view);
        onClick?.(event);
      }}
      {...rest}
    />
  );
}
