"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

export default function ImageFade(props: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...props}
      className={`${props.className ?? ""} image-fade ${loaded ? "image-loaded" : ""}`.trim()}
      onLoad={(event) => {
        setLoaded(true);
        props.onLoad?.(event);
      }}
    />
  );
}
