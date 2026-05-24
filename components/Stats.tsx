"use client";

import CountUp from "react-countup";

export default function Stats() {

return(

<section className="grid md:grid-cols-3 gap-6 px-10 py-24">

<div className="bg-white/5 rounded-3xl p-8">

<h1 className="text-5xl font-bold text-cyan-400">

₹<CountUp end={52000}/>

</h1>

<p className="mt-3 text-gray-400">

Potential savings identified

</p>

</div>


<div className="bg-white/5 rounded-3xl p-8">

<h1 className="text-5xl font-bold text-cyan-400">

<CountUp end={500}/>

</h1>

<p className="mt-3 text-gray-400">

AI stacks analyzed

</p>

</div>


<div className="bg-white/5 rounded-3xl p-8">

<h1 className="text-5xl font-bold text-cyan-400">

<CountUp end={40}/>%

</h1>

<p className="mt-3 text-gray-400">

Average savings

</p>

</div>

</section>

)

}