type Props={
monthly:number;
yearly:number;
currency:string;
}

export default function AISummary({
monthly,
yearly,
currency
}:Props){

const symbol=currency==="INR"?"₹":"$";

return(

<div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl p-8 mt-10 border border-white/10">

<h2 className="text-2xl font-bold mb-4">

AI Summary

</h2>

<p className="text-gray-300">

Your current stack shows opportunities
to reduce approximately

<strong>
 {" "}{symbol}{monthly.toLocaleString()}
</strong>

per month and

<strong>
 {" "}{symbol}{yearly.toLocaleString()}
</strong>

per year.

</p>

</div>

)

}