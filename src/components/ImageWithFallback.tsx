"use client";

import { useState } from "react";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    fallbackSrc?: string;
}

const ImageWithFallback = ({ src, fallbackSrc, alt, className, ...props }: ImageWithFallbackProps) => {
    const [imgSrc, setImgSrc] = useState(src);

    const defaultFallback = "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800";

    return (
        <img
            {...props}
            src={imgSrc || defaultFallback}
            alt={alt}
            className={className}
            onError={() => {
                if (imgSrc !== (fallbackSrc || defaultFallback)) {
                    setImgSrc(fallbackSrc || defaultFallback);
                }
            }}
        />
    );
};

export default ImageWithFallback;
