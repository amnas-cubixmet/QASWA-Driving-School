import type { Sign } from "./signs";
const red="#c82026", blue="#0755a5", black="#151515";
const line=(d:string,color=black,w=6,extra="")=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const fill=(d:string,c=black)=>'<path d="'+d+'" fill="'+c+'"/>';
const rect=(x:number,y:number,w:number,h:number,c:string,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const circle=(x:number,y:number,r:number,c:string)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const label=(s:string,x=50,y=61,size=32,c=black)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-weight="700" font-size="'+size+'" text-anchor="middle" fill="'+c+'">'+s+'</text>';
const transform=(s:string,t:string)=>'<g transform="'+t+'">'+s+'</g>';
const arrows:Record<string,string>={
 right:"M50 78 V48 Q50 36 64 36 H77 M65 24 L78 36 65 48",
 left:"M50 78 V48 Q50 36 36 36 H23 M35 24 L22 36 35 48",
 up:"M50 77 V23 M36 39 L50 23 64 39",
 uturn:"M34 76 V41 A16 16 0 0 1 66 41 V67 M53 56 L66 70 79 56",
 upleft:"M50 78 V23 M38 36 L50 23 62 36 M50 53 Q50 44 38 44 H22 M34 32 L22 44 34 56",
 upright:"M50 78 V23 M38 36 L50 23 62 36 M50 53 Q50 44 62 44 H78 M66 32 L78 44 66 56",
 downleft:"M72 28 L28 72 M28 51 V72 H49"};
function icon(k:string,c=black):string{
 if(arrows[k])return line(arrows[k],c,8);
 const car=(x:number,y:number,co:string)=>transform(rect(35,40,30,32,co,5)+rect(40,44,20,10,"white",2)+rect(39,64,5,4,"white")+rect(56,64,5,4,"white")+rect(37,70,5,7,co)+rect(58,70,5,7,co),"translate("+x+" "+y+") scale(.65)");
 const person=circle(50,32,5,c)+line("M50 40 L46 55 59 65 M46 55 L37 70 M49 42 L59 49 67 43 M49 42 L38 51",c,5);
 const cycle='<circle cx="31" cy="64" r="13" fill="none" stroke="'+c+'" stroke-width="4"/><circle cx="69" cy="64" r="13" fill="none" stroke="'+c+'" stroke-width="4"/>'+line("M31 64 L42 44 55 64 Z M55 64 L64 40 69 64 M37 44 H47 M64 40 L73 37",c,3);
 const a:Record<string,string>={
 cars:car(7,15,red)+car(40,15,black),
 horn:fill("M25 43 H42 L67 29 V68 L42 55 H25 Z",c)+line("M71 38 Q85 50 71 61",c,4),
 cycle,person,truck:rect(20,34,38,31,c,2)+rect(59,45,20,20,c,3)+rect(63,48,12,9,"white")+circle(34,69,7,c)+circle(67,69,7,c),
 curveR:line("M47 75 V57 Q47 36 65 36",c,13),
 curveL:line("M53 75 V57 Q53 36 35 36",c,13),
 hairR:line("M35 74 V49 A15 15 0 0 1 65 49 V64",c,10),
 hairL:line("M65 74 V49 A15 15 0 0 0 35 49 V64",c,10),
 reverseR:line("M36 76 V65 Q36 55 54 54 Q69 53 69 42 Q69 34 51 32",c,10),
 reverseL:line("M64 76 V65 Q64 55 46 54 Q31 53 31 42 Q31 34 49 32",c,10),
 ascent:fill("M23 72 L75 43 V72 Z",c),
 descent:fill("M23 43 L75 72 H23 Z",c),
 narrow:line("M31 75 V63 L40 43 V33 M69 75 V63 L60 43 V33",c,5),
 widens:line("M40 75 V61 L31 43 V33 M60 75 V61 L69 43 V33",c,5),
 bridge:line("M28 77 L40 64 V47 L28 35 M72 77 L60 64 V47 L72 35",c,5),
 slippery:transform(car(25,7,c),"rotate(-16 50 50)")+line("M40 58 Q27 63 42 69 T42 81 M60 57 Q47 62 61 68 T61 78",c,2),
 children:transform(person,"translate(6 4) scale(.75)")+transform(person,"translate(39 23) scale(.56)"),
 worker:circle(43,37,5,c)+line("M43 43 L51 55 41 72 M51 55 L61 70 M44 45 L58 51 65 68 M61 45 L70 70",c,5)+fill("M63 72 L78 63 83 75 Z",c),
 cross:line("M50 36 V77 M30 55 H70",c,9),
 sideR:line("M50 36 V77 M50 55 H70",c,9),
 sideL:line("M50 36 V77 M50 55 H30",c,9),
 t:line("M50 77 V44 M29 44 H71",c,9),
 y:line("M50 77 V54 L33 36 M50 54 L67 36",c,8),
 stagger:line("M50 35 V77 M50 47 H68 M50 65 H32",c,7),
 round:line("M39 44 Q53 30 65 46 L66 52 M63 59 Q62 74 45 72 L39 68 M32 60 Q25 48 38 42",c,5)+fill("M58 50 L68 55 71 43 Z M40 64 L35 71 48 76 Z M31 42 L42 39 40 50 Z",c),
 dip:line("M25 58 H34 Q40 72 50 72 Q60 72 66 58 H75",c,6),
 hump:line("M24 72 H34 Q50 42 66 72 H76",c,6),
 gravel:fill("M22 70 L78 70 78 78 22 78 Z",c)+[ [35,61],[43,56],[55,64],[62,48],[69,58],[51,43]].map(([x,y])=>circle(x,y,3,c)).join(""),
 cattle:fill("M23 48 L27 39 H34 L39 46 H62 L69 40 77 42 79 52 73 58 66 57 64 68 67 77 61 77 57 63 H39 L36 77 H30 L31 60 25 56 Z",c)+line("M26 47 L20 39",c,3),
 rocks:fill("M68 29 L48 77 H83 V29 Z",c)+fill("M34 41 L42 33 49 41 42 50 Z M23 61 L33 53 40 62 31 71 Z M42 67 L49 60 57 69 51 77 Z",c),
 ferry:line("M23 64 H77 L64 76 H35 Z M32 57 H68 M43 57 V42 H63 V57 M21 81 Q29 76 37 81 T53 81 T69 81 T85 81",c,4),
 median:line("M34 75 V55 M34 41 V32 M66 75 V55 M66 41 V32 M34 55 H66 M34 41 H66",c,5),
 major:line("M28 43 H72",c,13)+line("M50 50 V78",c,5),
 railgate:line("M27 77 V42 M73 77 V42 M27 46 H73 M27 70 H73 M35 47 L65 69 M65 47 L35 69 M43 47 V69 M57 47 V69",c,4),
 barrier:line("M29 70 V46 M71 70 V46 M27 49 H73 M38 49 L47 61 M56 49 L65 61",c,5),
 train:rect(31,38,38,30,c,5)+rect(38,43,24,12,"white",2)+circle(42,62,3,"white")+circle(58,62,3,"white")+line("M38 68 L29 77 M62 68 L71 77 M34 74 H66",c,4),
 fuel:rect(33,26,30,49,c,3)+rect(39,33,18,16,"white",2)+line("M63 42 Q75 38 75 54 V68 Q75 75 69 75 H63 M28 77 H68",c,4),
 aid:rect(43,26,14,48,red)+rect(26,43,48,14,red),
 food:line("M37 28 V74 M29 28 V43 Q37 52 45 43 V28 M37 28 V42 M63 28 Q51 42 63 52 V74",c,4),
 bed:line("M25 34 V74 M75 50 V74 M25 62 H75",c,6)+circle(36,49,7,c)+rect(45,49,29,12,c,3),
 phone:line("M34 28 Q22 43 38 62 T72 70 L66 56 54 61 Q41 52 39 40 L47 35 Z",c,7),
 dead:rect(45,45,10,35,c)+rect(32,28,36,17,red),
 deadside:rect(30,25,10,55,c)+rect(40,45,26,10,c)+rect(65,34,12,32,red),
 };
 return a[k]||label(k,50,61,34,c);
}
function road(k:string){
 let s=rect(8,5,84,90,"#424b55",5);
 const w="#fff",y="#f9d83e";
 const v=(x:number,dash=false,col=w)=>line("M"+x+" 8 V92",col,3,dash?'stroke-dasharray="10 8"':"");
 if(k==="broken")s+=v(50,true);else if(k==="solid")s+=v(50);else if(k==="double")s+=v(46)+v(54);else if(k==="mixed")s+=v(46)+v(54,true);
 else if(k==="edge")s+=v(18)+v(82);else if(k==="yellow")s+=v(16,false,y);else if(k==="stop")s+=line("M12 36 H88",w,6);else if(k==="yield")s+=line("M12 36 H88",w,5,'stroke-dasharray="12 8"');else if(k==="zebra")s+=[16,29,42,55,68,81].map(x=>rect(x,35,8,30,w)).join("");
 else if(k==="box"){s=rect(5,5,90,90,"#424b55",4)+'<rect x="17" y="17" width="66" height="66" fill="none" stroke="'+y+'" stroke-width="3"/>';for(let i=0;i<=4;i++){const d=16.5*i;s+=line("M"+(17+d)+" 17 L83 "+(83-d),y,2)+line("M17 "+(17+d)+" L"+(83-d)+" 83",y,2)}}
 else s+=icon(k,w);return s;
}
function hand(k:string){
 // Educational front-view schematics: the person's right arm is on the viewer's left.
 const person=circle(60,20,8,black)+line("M60 32 V66 M60 66 L48 88 M60 66 L72 88 M60 36 L77 55",black,7);
 if(k==="stop")return person+line("M60 36 H34 V13",black,7)+rect(30,4,8,12,black,2);
 if(k==="police")return person+line("M60 36 L36 24 L36 9",black,7)+rect(31,2,10,12,black,2);
 const arm=line("M60 36 H15",black,7)+rect(8,32,11,8,black,2);
 if(k==="left")return person+arm+line("M23 19 A17 17 0 1 0 25 55",red,3)+fill("M14 49 L26 58 28 45 Z",red);
 if(k==="pass")return person+arm+line("M12 51 Q33 70 48 47",red,3)+fill("M36 49 L49 44 48 56 Z",red);
 return person+arm;
}
export function signSvg(sign:Sign){
 const [type,k=""]=sign.art.split(":");let s="";
 switch(type){
 case "stop":s=fill("M32 4 H68 L96 32 V68 L68 96 H32 L4 68 V32 Z",red)+label("STOP",50,58,25,"white");break;
 case "yield":s=fill("M4 10 H96 L50 92 Z",red)+fill("M18 20 H82 L50 76 Z","white");break;
 case "noentry":s=circle(50,50,46,red)+rect(18,43,64,14,"white",2);break;
 case "empty":case "limit":case "ban":s=circle(50,50,47,red)+circle(50,50,37,"white")+(type==="limit"?label(k,50,62,34):type==="ban"?icon(k)+line("M20 20 L80 80",red,8):"");break;
 case "noparking":case "nostopping":s=circle(50,50,47,red)+circle(50,50,37,blue)+line("M20 20 L80 80",red,8)+(type==="nostopping"?line("M80 20 L20 80",red,8):"");break;
 case "oneway":s=rect(4,28,92,44,blue,2)+line(k==="left"?"M80 50 H20 M36 34 L20 50 36 66":"M20 50 H80 M64 34 L80 50 64 66","white",7);break;
 case "end":s=circle(50,50,46,black)+circle(50,50,42,"white")+line("M20 80 L80 20","#777",9);break;
 case "guide":s=rect(3,18,94,64,"#16713f",2)+label(k==="destination"?"KOCHI":"NH 66",50,41,12,"white")+label(k==="destination"?"24 km":"Kochi",50,59,12,"white")+line(k==="destination"?"M17 67 V29 M11 35 L17 29 23 35":"M69 66 H87 M81 60 L87 66 81 72","white",3);break;
 case "blue":s=circle(50,50,46,blue)+icon(k,"white");break;
 case "warn":s=fill("M50 3 L98 91 H2 Z",red)+fill("M50 18 L84 82 H16 Z","white")+transform(icon(k),"translate(11 14) scale(.78)");break;
 case "info":s=rect(4,4,92,92,blue,4)+(k==="P"?label("P",50,73,66,"white"):k==="H"?label("H",50,71,61,"white"):k==="dead"||k==="deadside"?icon(k,"white"):rect(15,14,70,72,"white",2)+icon(k));break;
 case "mark":s=road(k);break;
 case "hand":s=hand(k);break;
 case "light":case "flash":{
 s=rect(31,4,38,92,"#26282c",8)+circle(50,21,12,k==="red"?"#ec2828":"#54575a")+circle(50,50,12,k==="amber"?"#ffbd25":"#54575a")+circle(50,79,12,k==="green"?"#20bd55":"#54575a");
 if(k==="left"||k==="right")s+=transform(line(k==="left"?"M72 50 H28 M44 34 L28 50 44 66":"M28 50 H72 M56 34 L72 50 56 66","#20bd55",9),"translate(30 59) scale(.4)");
 if(type==="flash"){const y=k==="red"?21:50;s+=line("M21 "+y+" H8 M79 "+y+" H92 M18 "+(y-8)+" L10 "+(y-16)+" M82 "+(y-8)+" L90 "+(y-16),k==="red"?red:"#e0a21a",3)}break;}
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+s+'</svg>';
}
export const signImage=(sign:Sign)=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(signSvg(sign));
