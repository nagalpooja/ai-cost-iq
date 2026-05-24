"use client";

import { motion } from "framer-motion";

import {
Search,
TrendingDown,
BrainCircuit
} from "lucide-react";

const steps=[

{
icon:Search,
title:"Connect AI Stack",
description:
"Add ChatGPT, Claude, Cursor, Copilot and all tools your team uses.",
extra:
"We analyze plans, seats and usage patterns."
},

{
icon:TrendingDown,
title:"Detect Waste",
description:
"Find duplicate subscriptions and expensive plans.",
extra:
"See where you're paying for features your team doesn't use."
},

{
icon:BrainCircuit,
title:"Unlock Savings",
description:
"Receive actionable recommendations.",
extra:
"Estimate monthly and yearly savings instantly."
}

];


const container={

hidden:{opacity:0},

show:{

opacity:1,

transition:{

staggerChildren:0.4

}

}

};

import type { Variants } from "framer-motion";

const card = {

hidden:{

opacity:0,

scale:0.5,

y:100

},

show:{

opacity:1,

scale:1,

y:0,

transition:{

duration:0.8,

type:"spring" as const,

stiffness:120

}

}

} satisfies Variants;



export default function HowItWorks(){

return(

<section className="py-32 px-10">

<motion.div

variants={container}

initial="hidden"

whileInView="show"

viewport={{

once:true

}}

>

<div className="text-center mb-20">

<h1
className="
text-6xl
font-bold
mb-6
"
>

How AI CostIQ Works

</h1>

<p
className="
text-gray-400
text-xl
"
>

AI teams often overpay without realizing it.
Here&apos;s how we fix that.

</p>

</div>


<div className="grid md:grid-cols-3 gap-12">

{steps.map((step,index)=>{

const Icon=step.icon;

return(

<motion.div

key={index}

variants={card}

whileHover={{

scale:1.05,
y:-10

}}

className="
bg-white/5
backdrop-blur-xl
border
border-white/10
rounded-[35px]
p-12
shadow-[0_0_40px_#00ffff15]
"

>

<div
className="
w-16
h-16
rounded-2xl
bg-cyan-500/10
flex
items-center
justify-center
mb-8
"
>

<Icon
size={35}
className="text-cyan-400"
/>

</div>


<h2
className="
text-4xl
font-bold
mb-6
"
>

{step.title}

</h2>

<p
className="
text-gray-300
text-xl
leading-relaxed
"
>

{step.description}

</p>

<p
className="
text-gray-500
mt-8
"
>

{step.extra}

</p>

</motion.div>

)

})}

</div>

</motion.div>

</section>

)

}