"use client";

import jsPDF from "jspdf";

type Props = {
  monthly:number;
  yearly:number;
  recommendation:string;
}

export default function PDFExport({
  monthly,
  yearly,
  recommendation
}:Props){

const generatePDF=()=>{

const pdf=new jsPDF();

pdf.setFontSize(24);

pdf.text(
"AI CostIQ Report",
20,
20
);

pdf.setFontSize(16);

pdf.text(
`Monthly Savings: ${monthly}`,
20,
50
);

pdf.text(
`Yearly Savings: ${yearly}`,
20,
70
);

pdf.text(
`Recommendation:`,
20,
100
);

pdf.setFontSize(12);

pdf.text(
recommendation,
20,
120,
{
maxWidth:160
}
);

pdf.save(
"AI-Cost-Report.pdf"
);

};

return(

<button
onClick={generatePDF}
className="bg-cyan-500 px-6 py-4 rounded-xl mt-8 hover:bg-cyan-600 transition"
>

Download PDF

</button>

)

}