import { useEffect } from "react";

const SITE_URL = "https://jvictormds.com";

interface CaseMeta {
  title: string;
  description: string;
}

/** Título, descrição e canonical da página de case; restaura os valores da home ao sair. */
export const useCaseMeta = ({ title, description }: CaseMeta, slug: string) => {
  useEffect(() => {
    const url = `${SITE_URL}/cases/${slug}`;
    const previousTitle = document.title;
    document.title = title;

    const setAttr = (selector: string, attr: string, value: string) => {
      const tag = document.querySelector(selector);
      if (!tag) return () => undefined;
      const previous = tag.getAttribute(attr);
      tag.setAttribute(attr, value);
      return () => {
        if (previous !== null) tag.setAttribute(attr, previous);
      };
    };

    const restores = [
      setAttr('meta[name="description"]', "content", description),
      setAttr('meta[property="og:title"]', "content", title),
      setAttr('meta[property="og:description"]', "content", description),
      setAttr('meta[property="og:type"]', "content", "article"),
      setAttr('meta[property="og:url"]', "content", url),
      setAttr('meta[name="twitter:title"]', "content", title),
      setAttr('meta[name="twitter:description"]', "content", description),
      setAttr('link[rel="canonical"]', "href", url),
    ];

    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      restores.forEach((restore) => restore());
    };
  }, [title, description, slug]);
};
