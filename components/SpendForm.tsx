"use client";

import { useState } from "react";
import {
  Brain,
  DollarSign,
  Users,
  Cpu,
  Sparkles
} from "lucide-react";

import { runAudit, ToolKey } from "../lib/auditEngine";

import AISummary from "../components/AISummary";
import ReportCard from "../components/ReportCard";
import PDFExport from "../components/PDFExport";
import CurrencyToggle from "../components/CurrencyToggle";

export default function SpendForm() {

  const [currency,setCurrency]=useState("USD");

  const [auditResult,setAuditResult]=useState<ReturnType<typeof runAudit> | null>(null);

  const [formData, setFormData] = useState({
    tool: "ChatGPT" as ToolKey,
    plan: "Plus",
    seats: "",
    monthlySpend: "",
    teamSize: "",
    useCase: "Coding",
  });


  const handleChange=(

    e:React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >

  )=>{

    const name = e.target.name as keyof typeof formData;
    setFormData({
      ...formData,
      [name]: e.target.value,
    });

  };


  const handleAudit=()=>{

    const result=runAudit(formData);

    setAuditResult(result);

  };


  const convertCurrency=(amount:number)=>{

    if(currency==="INR"){

      return `₹${(amount*83).toLocaleString()}`;
    }

    return `$${amount}`;
  };


  return(

<div className="relative max-w-6xl mx-auto">

<div className="absolute inset-0 bg-cyan-500/10 blur-3xl rounded-full"/>

<div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 shadow-2xl">

<div className="flex justify-between items-center mb-8">

<div className="flex gap-3 items-center">

<div className="bg-cyan-500 p-3 rounded-xl">

<Sparkles size={22}/>

</div>

<div>

<h2 className="text-3xl font-bold">

Run AI Spend Audit

</h2>

<p className="text-gray-400">

Discover hidden savings instantly

</p>

</div>

</div>

<CurrencyToggle
currency={currency}
setCurrency={setCurrency}
/>

</div>



<div className="grid md:grid-cols-2 gap-6">

<div>

<label className="mb-2 flex items-center gap-2">

<Brain size={18}/>

AI Tool

</label>

<select
name="tool"
value={formData.tool}
onChange={handleChange}
className="w-full p-4 rounded-2xl bg-black border border-zinc-700"
>

<option>ChatGPT</option>
<option>Claude</option>
<option>Cursor</option>
<option>GitHub Copilot</option>
<option>OpenAI API</option>
<option>Anthropic API</option>
<option>Gemini</option>
<option>Windsurf</option>

</select>

</div>



<div>

<label className="mb-2 flex items-center gap-2">

<Cpu size={18}/>

Plan

</label>

<select
name="plan"
value={formData.plan}
onChange={handleChange}
className="w-full p-4 rounded-2xl bg-black border border-zinc-700"
>

<option>Free</option>
<option>Plus</option>
<option>Pro</option>
<option>Team</option>
<option>Business</option>
<option>Enterprise</option>

</select>

</div>



<div>

<label className="mb-2 flex items-center gap-2">

<Users size={18}/>

Seats

</label>

<input
name="seats"
value={formData.seats}
onChange={handleChange}
className="w-full p-4 rounded-2xl bg-black border border-zinc-700"
/>

</div>



<div>

<label className="mb-2 flex items-center gap-2">

<DollarSign size={18}/>

Monthly Spend

</label>

<input
name="monthlySpend"
value={formData.monthlySpend}
onChange={handleChange}
className="w-full p-4 rounded-2xl bg-black border border-zinc-700"
/>

</div>

</div>



<button
onClick={handleAudit}
className="w-full mt-10 bg-cyan-500 hover:bg-cyan-600 transition-all p-5 rounded-2xl font-bold text-lg"
>

Analyze My AI Spend →

</button>



{auditResult && (

<>

<div className="mt-10 grid md:grid-cols-3 gap-6">

<div className="bg-black p-6 rounded-2xl">

<h3 className="text-gray-400">

Monthly Savings

</h3>

<h1 className="text-4xl font-bold text-green-500">

{convertCurrency(
auditResult.monthlySavings
)}

</h1>

</div>


<div className="bg-black p-6 rounded-2xl">

<h3 className="text-gray-400">

Yearly Savings

</h3>

<h1 className="text-4xl font-bold text-cyan-400">

{convertCurrency(
auditResult.yearlySavings
)}

</h1>

</div>


<div className="bg-black p-6 rounded-2xl">

<h3 className="text-gray-400">

Recommendation

</h3>

<p className="mt-3">

{auditResult.recommendation}

</p>

</div>

</div>

<AISummary
monthly={
currency==="INR"
? auditResult.monthlySavings*83
: auditResult.monthlySavings
}
yearly={
currency==="INR"
? auditResult.yearlySavings*83
: auditResult.yearlySavings
}
currency={currency}
/>

<ReportCard
monthly={
currency==="INR"
? auditResult.monthlySavings*83
: auditResult.monthlySavings
}
yearly={
currency==="INR"
? auditResult.yearlySavings*83
: auditResult.yearlySavings
}
currency={currency}
/>

<PDFExport
monthly={auditResult.monthlySavings}
yearly={auditResult.yearlySavings}
recommendation={auditResult.recommendation}
/>

</>

)}

</div>

</div>

)

}