import { useLayoutEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Imagem que aparece em fade quando carrega. O espaço é reservado pelo contêiner
 * (proporção fixa), então nada pula. Imagem já em cache aparece na hora.
 */
export function ImagemSuave({ className, onLoad, onError, src, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [pronta, setPronta] = useState(false);

  useLayoutEffect(() => {
    const img = ref.current;
    setPronta(Boolean(img?.complete && img.naturalWidth > 0));
  }, [src]);

  return (
    <img
      {...props}
      ref={ref}
      src={src}
      onLoad={(e) => { setPronta(true); onLoad?.(e); }}
      onError={(e) => { setPronta(true); onError?.(e); }} // mostra o texto alternativo
      className={cn(className, 'transition-opacity duration-300 ease-out', pronta ? 'opacity-100' : 'opacity-0')}
    />
  );
}
