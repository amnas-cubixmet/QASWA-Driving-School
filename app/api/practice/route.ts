import { NextResponse } from "next/server";
import { questions } from "../../learning/questions";
const byId = new Map(questions.map(q=>[q.id,q]));
export async function POST(req:Request){
 try{
 const raw=await req.text();
 if(raw.length>30000)return NextResponse.json({error:"invalid"},{status:413});
 const body:unknown=JSON.parse(raw);
 if(!body||typeof body!=="object"||!("items" in body)||!Array.isArray(body.items)||body.items.length<1||body.items.length>100)return NextResponse.json({error:"invalid"},{status:400});
 const seen=new Set<string>();
 const results=[];
 for(const item of body.items){
  if(!item||typeof item!=="object"||typeof item.id!=="string"||seen.has(item.id)||!(item.answer===null||Number.isInteger(item.answer)&&item.answer>=0&&item.answer<3))return NextResponse.json({error:"invalid"},{status:400});
  const q=byId.get(item.id);
  if(!q)return NextResponse.json({error:"invalid"},{status:400});
  seen.add(item.id);
  results.push({id:q.id,answer:item.answer,correct:q.correct,ok:item.answer===q.correct,explanation:q.explanation,source:q.source});
 }
 return NextResponse.json({score:results.filter(x=>x.ok).length,total:results.length,results},{headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"invalid"},{status:400})}
}
