import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "./cropper.js";

const ImageCrop = () => {
    const [imageSrc, setImageSrc] = useState(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedImage, setCroppedImage] = useState(null);
    const [shape, setShape] = useState("circle");

    const handleFileChange = (event) => {
        if (event.target.files && event.target.files.length > 0) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                setImageSrc(reader.result);
            };
        }
    };

    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        getCroppedImg(imageSrc, croppedAreaPixels).then(setCroppedImage);
    }, [imageSrc]);

    return (
        <div className="flex flex-col items-center gap-4 p-4">
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <div className="flex gap-4 mt-4">
                <button
                    onClick={() => setShape("circle")}
                    className={`px-4 py-2 rounded w-[100px] ${shape === "circle" ? "bg-blue-500" : "bg-gray-300"}`}
                >
                    دایره‌ای
                </button>
                <button
                    onClick={() => setShape("square")}
                    className={`px-4 py-2 rounded w-[100px] ${shape === "square" ? "bg-blue-500" : "bg-gray-300"}`}
                >
                    مربع
                </button>
            </div>

            {imageSrc && (
                <div className="relative w-96 h-96 bg-gray-200">
                    <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        aspect={shape === "circle" ? 1 : undefined}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={onCropComplete}
                    />
                </div>
            )}

            {croppedImage && (
                <div className="flex flex-col items-center">
                    <div
                        className={`${shape === "circle" ? "rounded-full" : "rounded-md"
                            } overflow-hidden w-48 h-48 border-4 border-gray-500`}
                    >
                        <img
                            src={croppedImage}
                            alt="Cropped"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <a href={croppedImage} download="cropped-image.png">
                        <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded">دانلود تصویر</button>
                    </a>
                </div>
            )}
        </div>
    );
};

export default ImageCrop;
