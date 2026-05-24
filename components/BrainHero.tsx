"use client";

import { motion } from "framer-motion";
import {
Search,
BarChart3,
Bot,
FileText,
Trophy,
Brain
} from "lucide-react";

const cards=[

{
icon:Search,
title:"AI Spend Audit",
delay:0
},

{
icon:BarChart3,
title:"Savings Analytics",
delay:7
},

{
icon:Bot,
title:"Tool Recommendation",
delay:14
},

{
icon:FileText,
title:"AI Summary",
delay:21
},

{
icon:Trophy,
title:"Benchmarks",
delay:28
}

];

const stars=Array.from(
{length:100},
(_,i)=>({

id:i,
left:`${(i*13)%100}%`,
top:`${(i*19)%100}%`

})
);

export default function BrainHero(){

return(

<section
className="
relative
pt-0
min-h-[120vh]
overflow-hidden
flex
justify-center
items-center
"
>


<div
className="
absolute
inset-0
bg-gradient-to-b
from-[#020617]
via-[#07152e]
to-[#050B18]
-z-20
"
/>



{stars.map((star)=>(

<div
key={star.id}
className="
absolute
w-[3px]
h-[3px]
bg-cyan-300
rounded-full
opacity-60
animate-pulse
"

style={{

left:star.left,
top:star.top

}}

>

</div>

))}





<div
className="
absolute
w-[700px]
h-[700px]
rounded-full
border
border-purple-500/20
"
/>



<div
className="
absolute
w-[520px]
h-[520px]
rounded-full
border
border-dashed
border-cyan-500/30
"
/>



<motion.div

animate={{
scale:[1,1.1,1]
}}

transition={{
repeat:Infinity,
duration:3
}}

className="
absolute
w-[320px]
h-[320px]
bg-cyan-500/20
blur-[120px]
rounded-full
"
/>




<div
className="
absolute
w-[260px]
h-[260px]
rounded-full
border
border-cyan-400/40
"
/>


<motion.div

animate={{
scale:[1,1.05,1]
}}

transition={{
repeat:Infinity,
duration:3
}}

className="
relative
z-20
w-[220px]
h-[220px]
rounded-full
bg-gradient-to-r
from-cyan-500
via-blue-400
to-purple-500
flex
justify-center
items-center
shadow-[0_0_150px_#00ffff]
"

>

<Brain
size={100}
className="text-white"
/>

</motion.div>




{cards.map((card)=>{

const Icon=card.icon;

return(

<motion.div

key={card.title}

className="
absolute
w-[700px]
h-[700px]
"

animate={{
rotate:360
}}

transition={{

repeat:Infinity,
duration:35,
ease:"linear",
delay:card.delay

}}

>

<div
className="
absolute
left-1/2
top-0
-translate-x-1/2
"
>

<motion.div

whileHover={{
scale:1.1
}}

className="
w-[180px]
h-[180px]
rounded-full
bg-black/40
backdrop-blur-xl
border
border-cyan-500/20
flex
justify-center
items-center
flex-col
shadow-[0_0_40px_#00ffff20]
"
>

<Icon
size={40}
className="
text-cyan-400
mb-2
"
/>

<h3
className="
font-bold
text-center
px-4
"
>

{card.title}

</h3>

</motion.div>

</div>

</motion.div>

)

})}




<div
className="
absolute
bottom-[-170px]
text-center
z-30
"
>

<h1
className="
text-6xl
font-bold
bg-gradient-to-r
from-cyan-400
via-blue-400
to-purple-500
bg-clip-text
text-transparent
"
>

AI CostIQ

</h1>

<p
className="
mt-4
text-gray-400
text-xl
"
>

Intelligence that powers smarter AI spending

</p>

</div>

</section>

)

}