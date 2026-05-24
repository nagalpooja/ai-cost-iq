"use client";

import { useState } from "react";

export default function FAQ(){

const faq=[

{
q:"Is my data stored?",
a:"No sensitive information is shared publicly."
},

{
q:"How accurate are savings estimates?",
a:"Savings are estimated using pricing models and audit rules."
},

{
q:"Can I export reports?",
a:"Yes. PDF export is coming."
}

]

const [open,setOpen]=useState<number|null>(null);

return(

<section className="px-8 py-24">

<h1 className="text-center text-5xl font-bold mb-10">

FAQ

</h1>

{faq.map((item,index)=>(

<div
key={index}
onClick={()=>setOpen(
open===index?null:index
)}
className="mb-5 cursor-pointer bg-white/5 p-6 rounded-2xl"
>

<h2 className="font-bold">

{item.q}

</h2>

{open===index&&(

<p className="mt-4 text-gray-400">

{item.a}

</p>

)}

</div>

))}

</section>

)

}