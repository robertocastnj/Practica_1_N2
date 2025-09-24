import React from 'react'

export default function Card({ title, name, image }) {
  return (
    <>
      <div className="flex flex-col hover:scale-105">
        <div className="flex items-start">
          <img
            src={image}
            alt={name}
            className="w-full rounded-md object-cover"
          />
          <span className="vertical-text ml-1 text-xs font-semibold ">
            {title}
          </span>
        </div>
        <p className="mt-2 font-semibold">{name}</p>
      </div>
    </>
  )
}
