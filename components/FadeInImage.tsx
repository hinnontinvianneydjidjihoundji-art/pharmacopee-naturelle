"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

export default function FadeInImage(props: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...props}
      onLoad={(event) => {
        setLoaded(true);
        props.onLoad?.(event);
      }}
      style={{
        ...props.style,
        opacity: loaded ? 1 : 0,
        transition: "opacity 450ms ease-out, transform 650ms ease-out",
        transform: loaded ? "scale(1)" : "scale(1.015)",
      }}
    />
  );
}
