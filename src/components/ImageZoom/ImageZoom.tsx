
const ImageZoom = () => {
  const zoom = (e: any) => {
    const zoomer = e.currentTarget;
    let offsetX: number, offsetY: number;
    offsetX =
      e.nativeEvent.offsetX ||
      e.touches?.[0]?.pageX - zoomer.getBoundingClientRect().left;
    offsetY =
      e.nativeEvent.offsetY ||
      e.touches?.[0]?.pageY - zoomer.getBoundingClientRect().top;
    const x: number = (offsetX / zoomer.offsetWidth) * 100;
    const y: number = (offsetY / zoomer.offsetHeight) * 100;
    zoomer.style.backgroundPosition = `${x}% ${y}%`;
  };

  return (
    <figure
      className="zoom"
      onMouseMove={zoom}
      style={{
        width: "100%",
        backgroundImage:
          "url(//res.cloudinary.com/active-bridge/image/upload/slide1.jpg)",
      }}
    >
      <img
        src="//res.cloudinary.com/active-bridge/image/upload/slide1.jpg"
        alt="Zoomable"
      />
    </figure>
  );
};

export default ImageZoom;