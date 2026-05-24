type Props = {
  monthly:number;
  yearly:number;
  currency:string;
}

export default function ReportCard({
  monthly,
  yearly,
  currency
}:Props){

const symbol = currency==="INR" ? "₹" : "$";

return(

<div
id="report-card"
className="bg-white/5 rounded-3xl p-8 mt-10 border border-white/10"
>

<h2 className="text-3xl font-bold">

Savings Report

</h2>

<div className="grid md:grid-cols-2 gap-6 mt-8">

<div>

<p className="text-gray-400">

Monthly Savings

</p>

<h1 className="text-5xl text-cyan-400">

{symbol}{monthly.toLocaleString()}

</h1>

</div>


<div>

<p className="text-gray-400">

Yearly Savings

</p>

<h1 className="text-5xl text-green-400">

{symbol}{yearly.toLocaleString()}

</h1>

</div>

</div>

</div>

)

}