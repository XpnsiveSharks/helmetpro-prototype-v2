export const HeroBackground = () => {
  return (
    <>
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-accentPurple rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-accentBlue rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      <div className="absolute inset-0 grid-bg pointer-events-none z-0"></div>
    </>
  )
}
