"use client";
import { useEffect, useMemo, useState } from "react";

type Entry = { date:string; weight:string; breakfast:string; breakfastTime:string; lunch:string; lunchTime:string; dinner:string; dinnerTime:string; snacks:string; snackTime:string; steps:string; water:string; activity:string; notes:string };
const blank = ():Entry => ({date:new Date().toISOString().slice(0,10),weight:"",breakfast:"",breakfastTime:"",lunch:"",lunchTime:"",dinner:"",dinnerTime:"",snacks:"",snackTime:"",steps:"",water:"",activity:"",notes:""});
const fields:[keyof Entry,string,string][] = [["weight","Weight (kg)","number"],["steps","Steps","number"],["water","Water (litres)","number"],["activity","Exercise / activity","text"],["breakfast","Breakfast","text"],["breakfastTime","Breakfast time","time"],["lunch","Lunch","text"],["lunchTime","Lunch time","time"],["dinner","Dinner","text"],["dinnerTime","Dinner time","time"],["snacks","Snacks","text"],["snackTime","Snack time","time"],["notes","Daily notes","text"]];
export default function Home(){
 const [entry,setEntry]=useState<Entry>(blank()); const [history,setHistory]=useState<Entry[]>([]); const [tab,setTab]=useState<"today"|"history">("today"); const [ready,setReady]=useState(false);
 useEffect(()=>{try{setHistory(JSON.parse(localStorage.getItem("health-coach-entries")||"[]"));}catch{} setReady(true)},[]);
 const update=(key:keyof Entry,value:string)=>setEntry(e=>({...e,[key]:value}));
 const save=()=>{const next=[...history.filter(x=>x.date!==entry.date),entry].sort((a,b)=>b.date.localeCompare(a.date));setHistory(next);localStorage.setItem("health-coach-entries",JSON.stringify(next));};
 const load=(date:string)=>{const found=history.find(x=>x.date===date);if(found)setEntry(found);setTab("today")};
 const latest=useMemo(()=>history[0],[history]);
 if(!ready)return <main className="wrap">Loading your health coach…</main>;
 return <main className="wrap">
  <header><div><p className="eyebrow">YOUR DAILY WELLNESS COMPANION</p><h1>My Health Coach</h1><p className="muted">Small daily habits. Steady progress.</p></div><div className="date-pill">{new Date().toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})}</div></header>
  <nav><button className={tab==="today"?"active":""} onClick={()=>setTab("today")}>Today</button><button className={tab==="history"?"active":""} onClick={()=>setTab("history")}>History ({history.length})</button></nav>
  {tab==="today"? <><section className="panel"><div className="section-head"><div><h2>Daily check-in</h2><p className="muted">Record your meals, movement and hydration.</p></div><input aria-label="Entry date" type="date" value={entry.date} onChange={e=>update("date",e.target.value)}/></div>
  <div className="grid">{fields.map(([key,label,type])=><label key={key} className={key==="notes"||key==="activity"||["breakfast","lunch","dinner","snacks"].includes(key)?"wide":""}>{label}<input type={type} step={type==="number"?(key==="weight"?"0.1":"1"):undefined} min={type==="number"?"0":undefined} value={entry[key]} onChange={e=>update(key,e.target.value)} placeholder={type==="text"?"Add details…":""}/></label>)}</div>
  <button className="primary" onClick={save}>Save daily entry</button></section>
  <section className="stats"><article><span>Latest weight</span><strong>{latest?.weight?latest.weight+" kg":"—"}</strong></article><article><span>Steps today</span><strong>{entry.steps||"—"}</strong></article><article><span>Water today</span><strong>{entry.water?entry.water+" L":"—"}</strong></article></section></>:<section className="panel"><h2>Your history</h2>{history.length===0?<p className="muted">No entries yet. Save your first daily check-in to see it here.</p>:<div className="table-wrap"><table><thead><tr><th>Date</th><th>Weight</th><th>Steps</th><th>Water</th><th></th></tr></thead><tbody>{history.map(item=><tr key={item.date}><td>{item.date}</td><td>{item.weight?item.weight+" kg":"—"}</td><td>{item.steps||"—"}</td><td>{item.water?item.water+" L":"—"}</td><td><button className="link" onClick={()=>load(item.date)}>Edit</button></td></tr>)}</tbody></table></div>}</section>}
  <footer>Data is saved in this browser on this device. It does not sync across devices. Keep your health information private on shared computers.</footer>
 </main>;
}
