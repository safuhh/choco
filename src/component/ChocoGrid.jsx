export default function ChocoGrid() {
  return (
    <div
      className="
        grid 
        grid-cols-1 
        md:grid-cols-2 
        gap-6 
        w-full 
        max-w-[1200px] 
        mx-auto 
        mb-20 
        p-4 
        sm:p-6
      "
    >
      {/* Left Big Image */}
      <div
        className="
          overflow-hidden 
          rounded-2xl 
          shadow-xl 
          h-[400px] 
          sm:h-[500px] 
          md:h-[700px]
        "
      >
        <img
          src='https://choco-dubai.com/cdn/shop/files/DubaiChocolate-NormalDark.jpg?v=1759811668&width=1024'
          alt='Chocolate Left'
          className='
            w-full 
            h-full 
            object-cover 
            hover:scale-110 
            transition-transform 
            duration-500 
            ease-out 
            cursor-pointer
          '
        />
      </div>

      {/* Right Big Image */}
      <div
        className="
          overflow-hidden 
          rounded-2xl 
          shadow-xl 
          h-[400px] 
          sm:h-[500px] 
          md:h-[700px]
        "
      >
        <img
          src='https://www.loyka.co/cdn/shop/files/DubaiKunafaChocolateBar1.png?v=1751444541&width=1200'
          alt='Chocolate Right'
          className='
            w-full 
            h-full 
            object-cover 
            hover:scale-110 
            transition-transform 
            duration-500 
            ease-out 
            cursor-pointer
          '
        />
      </div>
    </div>
  );
}
