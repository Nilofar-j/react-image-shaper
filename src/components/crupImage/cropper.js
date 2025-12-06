export const getCroppedImg = (imageSrc, cropAreaPixels) => {
    return new Promise((resolve) => {
        const image = new Image();
        image.src = imageSrc;
        image.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            canvas.width = cropAreaPixels.width;
            canvas.height = cropAreaPixels.height;

            ctx.drawImage(
                image,
                cropAreaPixels.x,
                cropAreaPixels.y,
                cropAreaPixels.width,
                cropAreaPixels.height,
                0,
                0,
                cropAreaPixels.width,
                cropAreaPixels.height
            );

            resolve(canvas.toDataURL("image/png"));
        };
    });
};
