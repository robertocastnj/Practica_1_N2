import React, { useState } from 'react'
import Header from './Components/Header'
import Content from './Components/Content'
import ButtonDark from './Components/ButtonDark'

export default function App() {
  const [isDark, setIsDark] = useState(true)

  return (
    <>
      <div
        className={
          isDark ? 'bg-[#111827] text-white p-8' : 'p-8 bg-white text-black'
        }
      >
        <ButtonDark isDark={isDark} setIsDark={setIsDark} />
        <Header />
        <Content />
      </div>
    </>
  )
}
