import React, { useMemo } from 'react';
import { getPixelIconDataUrl } from '../engine/pixelSprites';

interface PixelSpriteProps {
  kind: 'pet' | 'food' | 'fashion' | 'furniture' | 'toy' | 'ui';
  id: string;
  size?: number;
  className?: string;
  alt?: string;
}

export const PixelSprite: React.FC<PixelSpriteProps> = ({
  kind,
  id,
  size = 32,
  className = '',
  alt = id
}) => {
  const src = useMemo(() => getPixelIconDataUrl(kind, id), [kind, id]);

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      draggable={false}
      className={`pixelated select-none shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
