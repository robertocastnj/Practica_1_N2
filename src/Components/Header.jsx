import React from 'react'
import ButtonDark from './ButtonDark'

export default function Header() {
  return (
    <>
      <header className="flex flex-col  gap-6 sm:flex-row sm:justify-between sm:items-start">
        <h1 className="text-4xl md:text-3xl font-bold">The creative crew</h1>
        <div className="max-w-md pl-6">
          <h2 className="text-xl font-bold mb-2">Who we are</h2>
          <p className="text-base">
            We are team of creatively diverse, driven, innovative individuals
            working in various locations from the world.
          </p>
        </div>
      </header>
    </>
  )
}
