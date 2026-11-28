import React from 'react';

// Illustrative service art must not be mistaken for a completed project photo.
const ServiceImageDisclosure = ({ label }) => label ? (
  <span className="absolute bottom-3 right-3 rounded-full bg-black/90 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white">
    {label}
  </span>
) : null;

export default ServiceImageDisclosure;
