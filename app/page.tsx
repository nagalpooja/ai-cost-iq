import HowItWorks from "../components/HowItWorks";
import SpendForm from "../components/SpendForm";
import { Sparkles } from "lucide-react";
import Benchmark from "../components/Benchmark";
import ToolLogos from "../components/ToolLogos";
import Stats from "../components/Stats";
import FAQ from "../components/FAQ";
import FadeIn from "../components/FadeIn";
import BrainHero from "../components/BrainHero";


export default function Home() {
  return (
    <main
className="
min-h-screen
text-white
overflow-hidden
relative
bg-gradient-to-b
from-[#020617]
via-[#07152e]
to-[#050B18]
"
>


      <div className="absolute top-[-150px] left-[-100px] w-[500px] h-[500px] bg-cyan-500/20 animate-pulse rounded-full blur-[140px]" />

      <div className="absolute top-[250px] right-[-100px] w-[450px] h-[450px] bg-purple-500/20 animate-pulse rounded-full blur-[140px]" />

      <div className="absolute bottom-0 left-[30%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[180px]" />



  

     <nav
className="
absolute
top-0
left-0
w-full
z-50
px-10
py-8
flex
justify-between
items-center
bg-transparent
"
>

<div className="flex gap-3 items-center">

<div className="
h-14
w-14
rounded-2xl
bg-gradient-to-r
from-cyan-400
to-blue-500
flex
items-center
justify-center
shadow-[0_0_30px_#00ffff50]
">

<Sparkles size={24}/>

</div>

<div>

<h1 className="font-bold text-3xl">

AI CostIQ

</h1>

<p className="text-gray-400">

AI Spend Intelligence

</p>

</div>

</div>


<a
href="#audit"
className="
bg-white
text-black
rounded-full
px-8
py-4
hover:scale-105
duration-300
"
>

Start Audit

</a>

</nav>

<BrainHero />

      <section className="relative z-10 text-center px-6 pt-20 pb-20">

        <div className="inline-flex px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10">

          🚀 Save up to 40% on AI costs

        </div>


        <h1 className="text-7xl font-bold mt-10 leading-tight">

          Optimize Your
          <br />

          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

            AI Spending

          </span>

        </h1>


        <p className="text-gray-400 text-xl mt-8 max-w-2xl mx-auto">

          Analyze ChatGPT, Claude, Cursor,
          GitHub Copilot and discover hidden
          savings instantly.

        </p>



       <div className="flex justify-center gap-5 mt-10">

  <a
    href="#learn"
    className="bg-cyan-500 px-8 py-4 rounded-full hover:scale-105 transition duration-300"
  >
    See How It Works
  </a>

  <a
    href="#benchmark"
    className="border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 transition duration-300"
  >
    Compare Spending
  </a>

</div>

      </section>
      




      <section
        id="audit"
        className="relative z-10 px-6 py-24"
      >

        <FadeIn>

   <SpendForm/>

</FadeIn>

      </section>





      <FadeIn>

   <HowItWorks/>

</FadeIn>
<FadeIn>

   <Benchmark/>

</FadeIn>
<ToolLogos />
<Stats />
<FadeIn>

   <FAQ/>

</FadeIn>


    </main>
  );
}