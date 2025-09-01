import React from "react";

export default function ColorSelect({ activeColor, setActiveColor, materialSelectionImages }) {
  const handleSelect = (colorKey) => {
    setActiveColor(colorKey);
  };

  return (
    <>
      {materialSelectionImages?.map((material) => (
        <div
          key={material.colorKey}
          className={`hover-tooltip color-btn style-image-square ${
            activeColor === material.colorKey ? "active" : ""
          }`}
          data-color={material.colorKey}
          data-price={material.price}
          onClick={() => handleSelect(material.colorKey)}
        >
          <span className="check-color">
            <img alt={material.name} src={material.image} width={100} height={100} />
          </span>
          <span className="tooltip">{material.name}</span>
        </div>
      ))}
    </>
  );
}