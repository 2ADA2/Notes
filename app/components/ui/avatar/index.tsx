"use client";

import { FC, useState } from "react";
import styles from "./avatar.module.css";
import Image from "next/image";

interface AvatarProps {
  width: number;
  height: number;
  src?: string;
  alt?: string;
}

const Avatar: FC<AvatarProps> = ({ width, height, src, alt }) => {
  const [hasError, setHasError] = useState(false);

  const onError = () => {
    setHasError(true);
  };

  if (!src || hasError) {
    return (
      <div
        className={`${styles.emptyAvatar} w-[24px] h-[24px] avatar`}></div>
    );
  }

  return (
    <Image
      onError={onError}
      src={src}
      alt={alt || "user-avatar"}
      width={width}
      height={height}
      className="avatar"
    />
  );
};

export default Avatar;
