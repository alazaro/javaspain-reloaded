import Giscus from '@giscus/react';

interface Props {
  slug: string;
}

export default function GiscusComments({ slug }: Props) {
  return (
    <Giscus
      repo="alazaro/javaspain-reloaded"
      repoId=""
      category="Comments"
      categoryId=""
      mapping="specific"
      term={slug}
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme="preferred_color_scheme"
      lang="es"
      loading="lazy"
    />
  );
}
