import "./globals.css";

export const metadata = {
title:"AI CostIQ",
description:"AI Spend Intelligence"
};

export default function RootLayout({

children,

}:{

children:React.ReactNode

}){

const stars = Array.from({ length: 100 }, (_, i) => ({
  id: i,
  left: `${(i * 13) % 100}%`,
  top: `${(i * 29) % 100}%`,
  size: (i % 3) + 1,
}));


return(

<html lang="en">

<body
className="
bg-gradient-to-b
from-[#020617]
via-[#07152e]
to-[#050B18]
text-white
overflow-x-hidden
relative
min-h-screen
"
>

{/* global stars */}

<div
className="
fixed
inset-0
-z-10
bg-gradient-to-b
from-[#020617]
via-[#07152e]
to-[#050B18]
"
>

{stars.map((star)=>(

<div
key={star.id}
className="
absolute
bg-cyan-300
rounded-full
opacity-50
animate-pulse
"
style={{

left:star.left,
top:star.top,
width:`${star.size}px`,
height:`${star.size}px`

}}
/>

))}

</div>

{children}

</body>

</html>

)

}