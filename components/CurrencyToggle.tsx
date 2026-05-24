"use client";

type Props={
currency:string;
setCurrency:(value:string)=>void;
}

export default function CurrencyToggle({
currency,
setCurrency
}:Props){

return(

<div className="flex gap-2">

<button
onClick={()=>setCurrency("USD")}
className={`px-4 py-2 rounded-xl ${
currency==="USD"
?"bg-cyan-500"
:"bg-white/10"
}`}
>
$
</button>

<button
onClick={()=>setCurrency("INR")}
className={`px-4 py-2 rounded-xl ${
currency==="INR"
?"bg-cyan-500"
:"bg-white/10"
}`}
>
₹
</button>

</div>

)

}