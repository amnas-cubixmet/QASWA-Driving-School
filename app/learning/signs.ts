export type Pair = [string,string];
export const categories: Record<string,Pair> = {mandatory:["Mandatory","നിർബന്ധിത ചിഹ്നങ്ങൾ"],prohibitory:["Prohibitory","നിരോധന ചിഹ്നങ്ങൾ"],direction:["Compulsory direction","നിർബന്ധിത ദിശ"],caution:["Cautionary","മുന്നറിയിപ്പ് ചിഹ്നങ്ങൾ"],information:["Informatory","വിവര ചിഹ്നങ്ങൾ"],signals:["Traffic lights","ട്രാഫിക് സിഗ്നലുകൾ"],police:["Police signals","പോലീസ് സിഗ്നലുകൾ"],driver:["Driver hand signals","ഡ്രൈവറുടെ കൈസിഗ്നലുകൾ"],markings:["Road markings","റോഡ് അടയാളങ്ങൾ"],railway:["Railway crossings","റെയിൽവേ ക്രോസിംഗുകൾ"],temporary:["Road works","റോഡ് പണി"],highway:["Highway guide signs","ദേശീയപാതയിലെ വഴിസൂചനകൾ"]};
export const signSource = "https://traffic.delhipolice.gov.in/en/learn-road-signages-and-markings";
export const rulesSource = "https://morth.gov.in/sites/default/files/Motor-Vehicle-Driving-Regulation-2017.pdf";
export const cmvrSource = "https://morth.nic.in/sites/default/files/CMVR-chapter2.pdf";
export const actSource = "https://www.indiacode.nic.in/handle/123456789/1798";
export const officialPractice = "https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do";
export const formatSource = "https://www.newindianexpress.com/states/kerala/2025/Sep/13/kerala-motor-vehicles-department-to-introduce-revised-pattern-for-online-learners-licence-test-from-october-1";
export type Sign = {id:string; category:string; art:string; name:Pair; action:Pair; source:string};
export const signs: Sign[] = [
 {
  "id": "stop",
  "category": "mandatory",
  "art": "stop",
  "name": [
   "Stop",
   "നിർത്തുക"
  ],
  "action": [
   "Come to a complete stop and yield before proceeding",
   "പൂർണമായി നിർത്തി മുൻഗണനയുള്ള വാഹനങ്ങൾക്ക് വഴി നൽകിയ ശേഷം മുന്നോട്ട് പോകുക"
  ],
  "source": "signs"
 },
 {
  "id": "yield",
  "category": "mandatory",
  "art": "yield",
  "name": [
   "Give way",
   "വഴി നൽകുക"
  ],
  "action": [
   "Slow down and yield; stop if necessary",
   "വേഗം കുറച്ച് മുൻഗണനയുള്ളവർക്ക് വഴി നൽകുക; ആവശ്യമെങ്കിൽ നിർത്തുക"
  ],
  "source": "signs"
 },
 {
  "id": "no-entry",
  "category": "prohibitory",
  "art": "noentry",
  "name": [
   "No entry",
   "പ്രവേശനമില്ല"
  ],
  "action": [
   "Do not enter from this direction",
   "ഈ ദിശയിൽ പ്രവേശിക്കരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "no-vehicles",
  "category": "prohibitory",
  "art": "empty",
  "name": [
   "Vehicles prohibited both ways",
   "ഇരുദിശയിലും വാഹന നിരോധനം"
  ],
  "action": [
   "Do not drive any vehicle into this road from either end",
   "ഇരുവശത്തുനിന്നും ഈ റോഡിലേക്ക് വാഹനവുമായി പ്രവേശിക്കരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "no-right",
  "category": "prohibitory",
  "art": "ban:right",
  "name": [
   "No right turn",
   "വലത്തോട്ട് തിരിയരുത്"
  ],
  "action": [
   "Do not turn right here; choose a permitted route",
   "ഇവിടെ വലത്തോട്ട് തിരിയരുത്; അനുവദിച്ച വഴി തിരഞ്ഞെടുക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "no-left",
  "category": "prohibitory",
  "art": "ban:left",
  "name": [
   "No left turn",
   "ഇടത്തോട്ട് തിരിയരുത്"
  ],
  "action": [
   "Do not turn left here; choose a permitted route",
   "ഇവിടെ ഇടത്തോട്ട് തിരിയരുത്; അനുവദിച്ച വഴി തിരഞ്ഞെടുക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "no-uturn",
  "category": "prohibitory",
  "art": "ban:uturn",
  "name": [
   "No U-turn",
   "യു-ടേൺ നിരോധനം"
  ],
  "action": [
   "Do not reverse direction here",
   "ഇവിടെ യു-ടേൺ എടുക്കരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "no-overtaking",
  "category": "prohibitory",
  "art": "ban:cars",
  "name": [
   "No overtaking",
   "മറികടക്കൽ നിരോധനം"
  ],
  "action": [
   "Remain behind the vehicle ahead",
   "മുന്നിലുള്ള വാഹനത്തിന് പിന്നിൽ തുടരുക"
  ],
  "source": "signs"
 },
 {
  "id": "no-horn",
  "category": "prohibitory",
  "art": "ban:horn",
  "name": [
   "No horn",
   "ഹോൺ നിരോധനം"
  ],
  "action": [
   "Avoid sounding the horn in this zone",
   "ഈ മേഖലയിൽ ഹോൺ മുഴക്കരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "no-cycle",
  "category": "prohibitory",
  "art": "ban:cycle",
  "name": [
   "No cycles",
   "സൈക്കിൾ പ്രവേശനമില്ല"
  ],
  "action": [
   "Cyclists must use a permitted alternative",
   "സൈക്കിൾ യാത്രക്കാർ മറ്റൊരു അനുവദനീയ വഴി ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "no-pedestrian",
  "category": "prohibitory",
  "art": "ban:person",
  "name": [
   "No pedestrians",
   "കാൽനടയാത്ര നിരോധനം"
  ],
  "action": [
   "Pedestrians must use another route",
   "കാൽനടയാത്രക്കാർ മറ്റൊരു വഴി ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "no-truck",
  "category": "prohibitory",
  "art": "ban:truck",
  "name": [
   "No trucks",
   "ചരക്കുലോറി പ്രവേശനമില്ല"
  ],
  "action": [
   "Truck drivers must choose an allowed route",
   "ലോറി ഡ്രൈവർമാർ അനുവദിച്ച വഴി തിരഞ്ഞെടുക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "no-parking",
  "category": "prohibitory",
  "art": "noparking",
  "name": [
   "No parking",
   "പാർക്കിംഗ് നിരോധനം"
  ],
  "action": [
   "Do not park within the restriction",
   "നിയന്ത്രണമുള്ള ഭാഗത്ത് വാഹനം പാർക്ക് ചെയ്യരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "no-stopping",
  "category": "prohibitory",
  "art": "nostopping",
  "name": [
   "No stopping",
   "വാഹനം നിർത്തരുത്"
  ],
  "action": [
   "Do not voluntarily stop or wait here",
   "ഇവിടെ സ്വമേധയാ വാഹനം നിർത്തുകയോ കാത്തുനിൽക്കുകയോ ചെയ്യരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "speed-20",
  "category": "mandatory",
  "art": "limit:20",
  "name": [
   "Speed limit 20 km/h",
   "പരമാവധി വേഗം 20 കി.മീ/മണിക്കൂർ"
  ],
  "action": [
   "Do not exceed 20 km/h",
   "മണിക്കൂറിൽ 20 കിലോമീറ്റർ കവിയരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "speed-30",
  "category": "mandatory",
  "art": "limit:30",
  "name": [
   "Speed limit 30 km/h",
   "പരമാവധി വേഗം 30 കി.മീ/മണിക്കൂർ"
  ],
  "action": [
   "Do not exceed 30 km/h",
   "മണിക്കൂറിൽ 30 കിലോമീറ്റർ കവിയരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "speed-40",
  "category": "mandatory",
  "art": "limit:40",
  "name": [
   "Speed limit 40 km/h",
   "പരമാവധി വേഗം 40 കി.മീ/മണിക്കൂർ"
  ],
  "action": [
   "Do not exceed 40 km/h",
   "മണിക്കൂറിൽ 40 കിലോമീറ്റർ കവിയരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "speed-50",
  "category": "mandatory",
  "art": "limit:50",
  "name": [
   "Speed limit 50 km/h",
   "പരമാവധി വേഗം 50 കി.മീ/മണിക്കൂർ"
  ],
  "action": [
   "Do not exceed 50 km/h",
   "മണിക്കൂറിൽ 50 കിലോമീറ്റർ കവിയരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "speed-60",
  "category": "mandatory",
  "art": "limit:60",
  "name": [
   "Speed limit 60 km/h",
   "പരമാവധി വേഗം 60 കി.മീ/മണിക്കൂർ"
  ],
  "action": [
   "Do not exceed 60 km/h",
   "മണിക്കൂറിൽ 60 കിലോമീറ്റർ കവിയരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "speed-80",
  "category": "mandatory",
  "art": "limit:80",
  "name": [
   "Speed limit 80 km/h",
   "പരമാവധി വേഗം 80 കി.മീ/മണിക്കൂർ"
  ],
  "action": [
   "Do not exceed 80 km/h",
   "മണിക്കൂറിൽ 80 കിലോമീറ്റർ കവിയരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "turn-left",
  "category": "direction",
  "art": "blue:left",
  "name": [
   "Compulsory left turn",
   "നിർബന്ധമായും ഇടത്തോട്ട് തിരിയുക"
  ],
  "action": [
   "Turn left only",
   "ഇടത്തോട്ട് മാത്രം തിരിയുക"
  ],
  "source": "signs"
 },
 {
  "id": "turn-right",
  "category": "direction",
  "art": "blue:right",
  "name": [
   "Compulsory right turn",
   "നിർബന്ധമായും വലത്തോട്ട് തിരിയുക"
  ],
  "action": [
   "Turn right only",
   "വലത്തോട്ട് മാത്രം തിരിയുക"
  ],
  "source": "signs"
 },
 {
  "id": "ahead",
  "category": "direction",
  "art": "blue:up",
  "name": [
   "Ahead only",
   "നേരെ മാത്രം"
  ],
  "action": [
   "Proceed straight; do not turn",
   "തിരിയാതെ നേരെ പോകുക"
  ],
  "source": "signs"
 },
 {
  "id": "ahead-left",
  "category": "direction",
  "art": "blue:upleft",
  "name": [
   "Ahead or left",
   "നേരെയോ ഇടത്തോട്ടോ"
  ],
  "action": [
   "Proceed straight or turn left",
   "നേരെ പോകുകയോ ഇടത്തോട്ട് തിരിയുകയോ ചെയ്യുക"
  ],
  "source": "signs"
 },
 {
  "id": "ahead-right",
  "category": "direction",
  "art": "blue:upright",
  "name": [
   "Ahead or right",
   "നേരെയോ വലത്തോട്ടോ"
  ],
  "action": [
   "Proceed straight or turn right",
   "നേരെ പോകുകയോ വലത്തോട്ട് തിരിയുകയോ ചെയ്യുക"
  ],
  "source": "signs"
 },
 {
  "id": "keep-left",
  "category": "direction",
  "art": "blue:downleft",
  "name": [
   "Keep left",
   "ഇടതുവശം ചേർന്ന് പോകുക"
  ],
  "action": [
   "Pass the obstruction on its left",
   "തടസ്സത്തിന്റെ ഇടതുവശത്തുകൂടി കടക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "cycle-track",
  "category": "direction",
  "art": "blue:cycle",
  "name": [
   "Compulsory cycle track",
   "സൈക്കിൾ പാത"
  ],
  "action": [
   "Use this path only for cycles",
   "ഈ പാത സൈക്കിളുകൾക്കായി മാത്രം ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "curve-right",
  "category": "caution",
  "art": "warn:curveR",
  "name": [
   "Right curve",
   "വലത്തോട്ടുള്ള വളവ്"
  ],
  "action": [
   "Reduce speed before the right curve",
   "വലത്തോട്ടുള്ള വളവിന് മുമ്പ് വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "curve-left",
  "category": "caution",
  "art": "warn:curveL",
  "name": [
   "Left curve",
   "ഇടത്തോട്ടുള്ള വളവ്"
  ],
  "action": [
   "Reduce speed before the left curve",
   "ഇടത്തോട്ടുള്ള വളവിന് മുമ്പ് വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "hairpin-right",
  "category": "caution",
  "art": "warn:hairR",
  "name": [
   "Right hairpin bend",
   "വലത്തോട്ടുള്ള ഹെയർപിൻ വളവ്"
  ],
  "action": [
   "Approach the sharp right bend slowly",
   "വലത്തോട്ടുള്ള കുത്തനെയുള്ള വളവിൽ വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "hairpin-left",
  "category": "caution",
  "art": "warn:hairL",
  "name": [
   "Left hairpin bend",
   "ഇടത്തോട്ടുള്ള ഹെയർപിൻ വളവ്"
  ],
  "action": [
   "Approach the sharp left bend slowly",
   "ഇടത്തോട്ടുള്ള കുത്തനെയുള്ള വളവിൽ വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "reverse-right",
  "category": "caution",
  "art": "warn:reverseR",
  "name": [
   "Right reverse bend",
   "ആദ്യം വലത്തോട്ടുള്ള തുടർവളവുകൾ"
  ],
  "action": [
   "Slow before successive bends starting right",
   "ആദ്യം വലത്തോട്ടുള്ള തുടർവളവുകൾക്ക് മുമ്പ് വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "reverse-left",
  "category": "caution",
  "art": "warn:reverseL",
  "name": [
   "Left reverse bend",
   "ആദ്യം ഇടത്തോട്ടുള്ള തുടർവളവുകൾ"
  ],
  "action": [
   "Slow before successive bends starting left",
   "ആദ്യം ഇടത്തോട്ടുള്ള തുടർവളവുകൾക്ക് മുമ്പ് വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "ascent",
  "category": "caution",
  "art": "warn:ascent",
  "name": [
   "Steep ascent",
   "കുത്തനെയുള്ള കയറ്റം"
  ],
  "action": [
   "Select a suitable gear for the uphill section",
   "കയറ്റത്തിന് അനുയോജ്യമായ ഗിയർ തിരഞ്ഞെടുക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "descent",
  "category": "caution",
  "art": "warn:descent",
  "name": [
   "Steep descent",
   "കുത്തനെയുള്ള ഇറക്കം"
  ],
  "action": [
   "Use a suitable lower gear and control speed",
   "അനുയോജ്യമായ താഴ്ന്ന ഗിയർ ഉപയോഗിച്ച് വേഗം നിയന്ത്രിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "narrow",
  "category": "caution",
  "art": "warn:narrow",
  "name": [
   "Road narrows",
   "റോഡ് ഇടുങ്ങുന്നു"
  ],
  "action": [
   "Reduce speed and give sufficient clearance",
   "വേഗം കുറച്ച് ആവശ്യത്തിന് ഇടം നൽകുക"
  ],
  "source": "signs"
 },
 {
  "id": "widens",
  "category": "caution",
  "art": "warn:widens",
  "name": [
   "Road widens",
   "റോഡിന് വീതി കൂടുന്നു"
  ],
  "action": [
   "Maintain lane discipline as the road widens",
   "റോഡിന് വീതി കൂടുമ്പോഴും പാതക്രമം പാലിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "bridge",
  "category": "caution",
  "art": "warn:bridge",
  "name": [
   "Narrow bridge",
   "ഇടുങ്ങിയ പാലം"
  ],
  "action": [
   "Slow and allow safe passage for opposing traffic",
   "വേഗം കുറച്ച് എതിർദിശയിലെ വാഹനങ്ങൾക്ക് സുരക്ഷിതമായി കടക്കാൻ ഇടം നൽകുക"
  ],
  "source": "signs"
 },
 {
  "id": "slippery",
  "category": "caution",
  "art": "warn:slippery",
  "name": [
   "Slippery road",
   "വഴുക്കലുള്ള റോഡ്"
  ],
  "action": [
   "Reduce speed and avoid abrupt braking or steering",
   "വേഗം കുറച്ച് പെട്ടെന്നുള്ള ബ്രേക്കിംഗും സ്റ്റിയറിംഗ് മാറ്റവും ഒഴിവാക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "cycle-cross",
  "category": "caution",
  "art": "warn:cycle",
  "name": [
   "Cycle crossing",
   "സൈക്കിൾ കടക്കുന്ന സ്ഥലം"
  ],
  "action": [
   "Watch for cyclists crossing ahead",
   "മുന്നിൽ റോഡ് മുറിച്ചുകടക്കുന്ന സൈക്കിൾ യാത്രക്കാരെ ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "ped-cross",
  "category": "caution",
  "art": "warn:person",
  "name": [
   "Pedestrian crossing ahead",
   "കാൽനട ക്രോസിംഗ് മുന്നിൽ"
  ],
  "action": [
   "Slow down and yield to people crossing",
   "വേഗം കുറച്ച് കടക്കുന്ന കാൽനടയാത്രക്കാർക്ക് വഴി നൽകുക"
  ],
  "source": "signs"
 },
 {
  "id": "school",
  "category": "caution",
  "art": "warn:children",
  "name": [
   "School ahead",
   "സ്കൂൾ മുന്നിൽ"
  ],
  "action": [
   "Slow and watch for children",
   "വേഗം കുറച്ച് കുട്ടികളെ ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "works",
  "category": "temporary",
  "art": "warn:worker",
  "name": [
   "Road works",
   "റോഡ് പണി നടക്കുന്നു"
  ],
  "action": [
   "Slow and follow temporary traffic controls",
   "വേഗം കുറച്ച് താൽക്കാലിക ഗതാഗത നിർദ്ദേശങ്ങൾ പാലിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "crossroad",
  "category": "caution",
  "art": "warn:cross",
  "name": [
   "Crossroads",
   "നാലും കൂടിയ കവല"
  ],
  "action": [
   "Slow and check traffic from both sides",
   "വേഗം കുറച്ച് ഇരുവശത്തുനിന്നുമുള്ള ഗതാഗതം ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "side-right",
  "category": "caution",
  "art": "warn:sideR",
  "name": [
   "Side road right",
   "വലതുവശത്ത് ഉപറോഡ്"
  ],
  "action": [
   "Look for vehicles emerging from the right",
   "വലതുവശത്തുനിന്ന് വരുന്ന വാഹനങ്ങളെ ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "side-left",
  "category": "caution",
  "art": "warn:sideL",
  "name": [
   "Side road left",
   "ഇടതുവശത്ത് ഉപറോഡ്"
  ],
  "action": [
   "Look for vehicles emerging from the left",
   "ഇടതുവശത്തുനിന്ന് വരുന്ന വാഹനങ്ങളെ ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "t-junction",
  "category": "caution",
  "art": "warn:t",
  "name": [
   "T-junction",
   "ടി ആകൃതിയിലുള്ള കവല"
  ],
  "action": [
   "Slow and prepare to turn left or right",
   "വേഗം കുറച്ച് ഇടത്തോട്ടോ വലത്തോട്ടോ തിരിയാൻ തയ്യാറാകുക"
  ],
  "source": "signs"
 },
 {
  "id": "y-junction",
  "category": "caution",
  "art": "warn:y",
  "name": [
   "Y-junction",
   "വൈ ആകൃതിയിലുള്ള കവല"
  ],
  "action": [
   "Choose the appropriate branch safely",
   "സുരക്ഷിതമായി ആവശ്യമായ വഴി തിരഞ്ഞെടുക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "staggered",
  "category": "caution",
  "art": "warn:stagger",
  "name": [
   "Staggered junction",
   "ഇടവിട്ടുള്ള ഉപറോഡുകൾ"
  ],
  "action": [
   "Watch for traffic from successive side roads",
   "ഇടവിട്ടുള്ള ഉപറോഡുകളിൽനിന്നുള്ള വാഹനങ്ങളെ ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "roundabout",
  "category": "caution",
  "art": "warn:round",
  "name": [
   "Roundabout ahead",
   "റൗണ്ട്എബൗട്ട് മുന്നിൽ"
  ],
  "action": [
   "Yield to traffic already circulating",
   "റൗണ്ട്എബൗട്ടിൽ സഞ്ചരിക്കുന്ന വാഹനങ്ങൾക്ക് മുൻഗണന നൽകുക"
  ],
  "source": "signs"
 },
 {
  "id": "dip",
  "category": "caution",
  "art": "warn:dip",
  "name": [
   "Dangerous dip",
   "റോഡിൽ അപകടകരമായ താഴ്‌ച"
  ],
  "action": [
   "Slow before the dip",
   "താഴ്‌ചയ്ക്ക് മുമ്പ് വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "hump",
  "category": "caution",
  "art": "warn:hump",
  "name": [
   "Hump or speed breaker",
   "റോഡിലെ ഉയർച്ച"
  ],
  "action": [
   "Slow before crossing the hump",
   "ഉയർച്ച കടക്കുന്നതിന് മുമ്പ് വേഗം കുറയ്ക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "gravel",
  "category": "caution",
  "art": "warn:gravel",
  "name": [
   "Loose gravel",
   "ചരൽ നിറഞ്ഞ റോഡ്"
  ],
  "action": [
   "Drive slowly without sudden manoeuvres",
   "പെട്ടെന്നുള്ള ദിശാമാറ്റം ഒഴിവാക്കി പതുക്കെ ഓടിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "barrier",
  "category": "caution",
  "art": "warn:barrier",
  "name": [
   "Barrier ahead",
   "തടയണ മുന്നിൽ"
  ],
  "action": [
   "Slow and be ready to stop at the barrier",
   "വേഗം കുറച്ച് തടയണയ്ക്ക് മുമ്പ് നിർത്താൻ തയ്യാറാകുക"
  ],
  "source": "signs"
 },
 {
  "id": "rail-gated",
  "category": "railway",
  "art": "warn:railgate",
  "name": [
   "Guarded railway crossing",
   "ഗേറ്റുള്ള റെയിൽവേ ക്രോസിംഗ്"
  ],
  "action": [
   "Stop when the gate is closing or closed",
   "ഗേറ്റ് അടയ്ക്കുമ്പോഴോ അടഞ്ഞിരിക്കുമ്പോഴോ നിർത്തുക"
  ],
  "source": "rules"
 },
 {
  "id": "rail-ungated",
  "category": "railway",
  "art": "warn:train",
  "name": [
   "Unguarded railway crossing",
   "ഗേറ്റില്ലാത്ത റെയിൽവേ ക്രോസിംഗ്"
  ],
  "action": [
   "Slow and ensure no train is approaching before crossing",
   "വേഗം കുറച്ച് ട്രെയിൻ വരുന്നില്ലെന്ന് ഉറപ്പാക്കിയ ശേഷം കടക്കുക"
  ],
  "source": "rules"
 },
 {
  "id": "parking",
  "category": "information",
  "art": "info:P",
  "name": [
   "Parking area",
   "പാർക്കിംഗ് സ്ഥലം"
  ],
  "action": [
   "Park in the designated area subject to restrictions",
   "നിയന്ത്രണങ്ങൾ പാലിച്ച് നിർദ്ദിഷ്ട സ്ഥലത്ത് പാർക്ക് ചെയ്യുക"
  ],
  "source": "signs"
 },
 {
  "id": "hospital",
  "category": "information",
  "art": "info:H",
  "name": [
   "Hospital",
   "ആശുപത്രി"
  ],
  "action": [
   "Use the facility when needed; avoid unnecessary noise",
   "ആവശ്യമെങ്കിൽ ആശുപത്രി ഉപയോഗിക്കുക; അനാവശ്യ ശബ്ദം ഒഴിവാക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "fuel",
  "category": "information",
  "art": "info:fuel",
  "name": [
   "Fuel station",
   "ഇന്ധന പമ്പ്"
  ],
  "action": [
   "Enter the fuel station safely when needed",
   "ആവശ്യമെങ്കിൽ സുരക്ഷിതമായി ഇന്ധന പമ്പിലേക്ക് പ്രവേശിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "first-aid",
  "category": "information",
  "art": "info:aid",
  "name": [
   "First aid post",
   "പ്രഥമ ശുശ്രൂഷാ കേന്ദ്രം"
  ],
  "action": [
   "Seek first aid here when needed",
   "ആവശ്യമെങ്കിൽ ഇവിടെ പ്രഥമ ശുശ്രൂഷ തേടുക"
  ],
  "source": "signs"
 },
 {
  "id": "food",
  "category": "information",
  "art": "info:food",
  "name": [
   "Eating place",
   "ഭക്ഷണശാല"
  ],
  "action": [
   "Leave the carriageway safely to use the facility",
   "റോഡിൽ നിന്ന് സുരക്ഷിതമായി മാറി ഭക്ഷണശാല ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "rest",
  "category": "information",
  "art": "info:bed",
  "name": [
   "Resting place",
   "വിശ്രമസ്ഥലം"
  ],
  "action": [
   "Use the facility for a safe rest break",
   "സുരക്ഷിതമായി വിശ്രമിക്കാൻ ഈ സൗകര്യം ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "phone",
  "category": "information",
  "art": "info:phone",
  "name": [
   "Public telephone",
   "പൊതു ടെലിഫോൺ"
  ],
  "action": [
   "Use the telephone after parking safely",
   "സുരക്ഷിതമായി പാർക്ക് ചെയ്ത ശേഷം ടെലിഫോൺ ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "dead-end",
  "category": "information",
  "art": "info:dead",
  "name": [
   "No thorough road",
   "തുടർവഴിയില്ല"
  ],
  "action": [
   "Plan a safe turnaround if necessary",
   "ആവശ്യമെങ്കിൽ സുരക്ഷിതമായി തിരിച്ചു പോകാൻ തയ്യാറാകുക"
  ],
  "source": "signs"
 },
 {
  "id": "dead-side",
  "category": "information",
  "art": "info:deadside",
  "name": [
   "No thorough side road",
   "ഉപറോഡിന് തുടർവഴിയില്ല"
  ],
  "action": [
   "Avoid the side road if seeking a through route",
   "തുടർയാത്രയ്ക്കുള്ള വഴിയാണെങ്കിൽ ഈ ഉപറോഡ് ഒഴിവാക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "red",
  "category": "signals",
  "art": "light:red",
  "name": [
   "Red traffic light",
   "ചുവന്ന സിഗ്നൽ"
  ],
  "action": [
   "Stop before the stop line unless lawfully directed otherwise",
   "നിയമാനുസൃതമായ മറ്റൊരു നിർദ്ദേശമില്ലെങ്കിൽ സ്റ്റോപ്പ് വരയ്ക്ക് മുമ്പ് നിർത്തുക"
  ],
  "source": "rules"
 },
 {
  "id": "amber",
  "category": "signals",
  "art": "light:amber",
  "name": [
   "Amber traffic light",
   "മഞ്ഞ സിഗ്നൽ"
  ],
  "action": [
   "Stop if it can be done safely",
   "സുരക്ഷിതമായി നിർത്താൻ കഴിയുമെങ്കിൽ നിർത്തുക"
  ],
  "source": "rules"
 },
 {
  "id": "green",
  "category": "signals",
  "art": "light:green",
  "name": [
   "Green traffic light",
   "പച്ച സിഗ്നൽ"
  ],
  "action": [
   "Proceed only when the way is clear",
   "മുന്നിലെ വഴി തടസ്സമില്ലെങ്കിൽ മാത്രം മുന്നോട്ട് പോകുക"
  ],
  "source": "rules"
 },
 {
  "id": "flash-red",
  "category": "signals",
  "art": "flash:red",
  "name": [
   "Flashing red",
   "മിന്നുന്ന ചുവന്ന സിഗ്നൽ"
  ],
  "action": [
   "Stop, yield and proceed only when safe",
   "നിർത്തി വഴി നൽകിയ ശേഷം സുരക്ഷിതമെങ്കിൽ മാത്രം കടക്കുക"
  ],
  "source": "rules"
 },
 {
  "id": "flash-amber",
  "category": "signals",
  "art": "flash:amber",
  "name": [
   "Flashing amber",
   "മിന്നുന്ന മഞ്ഞ സിഗ്നൽ"
  ],
  "action": [
   "Slow down and yield to traffic in the junction",
   "വേഗം കുറച്ച് കവലയിലുള്ള വാഹനങ്ങൾക്ക് വഴി നൽകുക"
  ],
  "source": "rules"
 },
 {
  "id": "green-left",
  "category": "signals",
  "art": "light:left",
  "name": [
   "Green left arrow",
   "ഇടത്തോട്ടുള്ള പച്ച അമ്പ്"
  ],
  "action": [
   "Follow the indicated left direction when safe",
   "സുരക്ഷിതമാണെങ്കിൽ സൂചിപ്പിച്ച ഇടത് ദിശയിൽ പോകുക"
  ],
  "source": "rules"
 },
 {
  "id": "green-right",
  "category": "signals",
  "art": "light:right",
  "name": [
   "Green right arrow",
   "വലത്തോട്ടുള്ള പച്ച അമ്പ്"
  ],
  "action": [
   "Follow the indicated right direction when safe",
   "സുരക്ഷിതമാണെങ്കിൽ സൂചിപ്പിച്ച വലത് ദിശയിൽ പോകുക"
  ],
  "source": "rules"
 },
 {
  "id": "broken",
  "category": "markings",
  "art": "mark:broken",
  "name": [
   "Broken centre line",
   "ഇടവിട്ട മധ്യരേഖ"
  ],
  "action": [
   "Cross only where permitted and safe",
   "അനുവദനീയവും സുരക്ഷിതവുമാണെങ്കിൽ മാത്രം രേഖ കടക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "solid",
  "category": "markings",
  "art": "mark:solid",
  "name": [
   "Solid centre line",
   "തുടർച്ചയായ മധ്യരേഖ"
  ],
  "action": [
   "Do not cross to overtake",
   "മറികടക്കുന്നതിനായി രേഖ കടക്കരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "double",
  "category": "markings",
  "art": "mark:double",
  "name": [
   "Double solid lines",
   "ഇരട്ട തുടർച്ചയായ രേഖ"
  ],
  "action": [
   "Do not cross either way to overtake",
   "മറികടക്കാൻ ഇരുദിശയിലും രേഖ കടക്കരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "mixed",
  "category": "markings",
  "art": "mark:mixed",
  "name": [
   "Solid and broken lines",
   "തുടർച്ചയായതും ഇടവിട്ടതുമായ രേഖകൾ"
  ],
  "action": [
   "Cross only from the broken-line side when permitted and safe",
   "അനുവദനീയവും സുരക്ഷിതവുമെങ്കിൽ ഇടവിട്ട രേഖയുടെ വശത്തുനിന്ന് മാത്രം കടക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "stop-line",
  "category": "markings",
  "art": "mark:stop",
  "name": [
   "Stop line",
   "സ്റ്റോപ്പ് രേഖ"
  ],
  "action": [
   "Stop before this line when required",
   "നിർത്തേണ്ടപ്പോൾ ഈ രേഖയ്ക്ക് മുമ്പ് നിർത്തുക"
  ],
  "source": "signs"
 },
 {
  "id": "yield-line",
  "category": "markings",
  "art": "mark:yield",
  "name": [
   "Give-way line",
   "വഴി നൽകാനുള്ള രേഖ"
  ],
  "action": [
   "Yield to priority traffic before crossing",
   "രേഖ കടക്കുന്നതിന് മുമ്പ് മുൻഗണനയുള്ള വാഹനങ്ങൾക്ക് വഴി നൽകുക"
  ],
  "source": "signs"
 },
 {
  "id": "edge",
  "category": "markings",
  "art": "mark:edge",
  "name": [
   "Edge line",
   "റോഡിന്റെ അരികിലെ രേഖ"
  ],
  "action": [
   "Keep within the carriageway edge",
   "റോഡിന്റെ അരികിലെ രേഖയ്ക്കുള്ളിൽ സഞ്ചരിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "yellow-kerb",
  "category": "markings",
  "art": "mark:yellow",
  "name": [
   "Yellow no-parking line",
   "പാർക്കിംഗ് നിരോധിക്കുന്ന മഞ്ഞ രേഖ"
  ],
  "action": [
   "Do not park along the restricted kerb",
   "നിയന്ത്രണമുള്ള അരികിൽ പാർക്ക് ചെയ്യരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "box",
  "category": "markings",
  "art": "mark:box",
  "name": [
   "Yellow box junction",
   "മഞ്ഞ ചതുരക്കവല"
  ],
  "action": [
   "Enter only if the exit is clear",
   "പുറത്തേക്കുള്ള വഴി തടസ്സമില്ലെങ്കിൽ മാത്രം പ്രവേശിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "zebra",
  "category": "markings",
  "art": "mark:zebra",
  "name": [
   "Zebra crossing",
   "സീബ്രാ ക്രോസിംഗ്"
  ],
  "action": [
   "Give way to pedestrians crossing",
   "റോഡ് കടക്കുന്ന കാൽനടയാത്രക്കാർക്ക് വഴി നൽകുക"
  ],
  "source": "signs"
 },
 {
  "id": "lane-left",
  "category": "markings",
  "art": "mark:left",
  "name": [
   "Left-turn lane arrow",
   "ഇടത്തോട്ട് തിരിയാനുള്ള പാതയിലെ അമ്പ്"
  ],
  "action": [
   "Use the marked lane for the indicated turn",
   "സൂചിപ്പിച്ച തിരിവിനായി അടയാളപ്പെടുത്തിയ പാത ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "lane-right",
  "category": "markings",
  "art": "mark:right",
  "name": [
   "Right-turn lane arrow",
   "വലത്തോട്ട് തിരിയാനുള്ള പാതയിലെ അമ്പ്"
  ],
  "action": [
   "Stay in the marked right-turn lane",
   "വലത്തോട്ട് തിരിയാനുള്ള അടയാളപ്പെടുത്തിയ പാതയിൽ തുടരുക"
  ],
  "source": "signs"
 },
 {
  "id": "lane-ahead",
  "category": "markings",
  "art": "mark:up",
  "name": [
   "Straight lane arrow",
   "നേരെ പോകാനുള്ള പാതയിലെ അമ്പ്"
  ],
  "action": [
   "Use the lane to proceed straight",
   "നേരെ പോകാൻ ഈ പാത ഉപയോഗിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "police-stop",
  "category": "police",
  "art": "hand:police",
  "name": [
   "Police stop signal",
   "പോലീസിന്റെ നിർത്താനുള്ള സിഗ്നൽ"
  ],
  "action": [
   "Stop as directed and wait for permission to proceed",
   "നിർദ്ദേശപ്രകാരം നിർത്തി മുന്നോട്ട് പോകാനുള്ള അനുമതിക്കായി കാത്തിരിക്കുക"
  ],
  "source": "rules"
 },
 {
  "id": "driver-stop",
  "category": "driver",
  "art": "hand:stop",
  "name": [
   "Driver hand signal for stopping",
   "ഡ്രൈവർ നിർത്താനുള്ള കൈസിഗ്നൽ"
  ],
  "action": [
   "Raise the right forearm vertically with palm to the right if indicators fail",
   "സിഗ്നൽ ഉപകരണം പ്രവർത്തിക്കാത്തപ്പോൾ വലത് കൈമുട്ടിന് മുകളിലുള്ള ഭാഗം ലംബമായി ഉയർത്തി കൈപ്പത്തി വലത്തോട്ട് കാണിക്കുക"
  ],
  "source": "rules"
 },
 {
  "id": "driver-right",
  "category": "driver",
  "art": "hand:right",
  "name": [
   "Driver hand signal for right turn",
   "വലത്തോട്ട് തിരിയാനുള്ള കൈസിഗ്നൽ"
  ],
  "action": [
   "Extend the right arm horizontally with palm facing forward if indicators fail",
   "ഇൻഡിക്കേറ്റർ പ്രവർത്തിക്കാത്തപ്പോൾ വലത് കൈ തിരശ്ചീനമായി നീട്ടി കൈപ്പത്തി മുന്നോട്ട് കാണിക്കുക"
  ],
  "source": "rules"
 },
 {
  "id": "driver-left",
  "category": "driver",
  "art": "hand:left",
  "name": [
   "Driver hand signal for left turn",
   "ഇടത്തോട്ട് തിരിയാനുള്ള കൈസിഗ്നൽ"
  ],
  "action": [
   "Extend the right arm and rotate anticlockwise if indicators fail",
   "ഇൻഡിക്കേറ്റർ പ്രവർത്തിക്കാത്തപ്പോൾ വലത് കൈ നീട്ടി ഘടികാരദിശയ്ക്ക് എതിരായി ചുറ്റുക"
  ],
  "source": "rules"
 },
 {
  "id": "driver-pass",
  "category": "driver",
  "art": "hand:pass",
  "name": [
   "Driver hand signal allowing overtaking",
   "മറികടക്കാൻ അനുമതി നൽകുന്ന കൈസിഗ്നൽ"
  ],
  "action": [
   "Extend the right arm and swing it back and forth in a semicircle",
   "വലത് കൈ നീട്ടി അർധവൃത്താകൃതിയിൽ മുന്നോട്ടും പിന്നോട്ടും വീശുക"
  ],
  "source": "rules"
 },
 {
  "id": "one-way",
  "category": "mandatory",
  "art": "oneway:right",
  "name": [
   "One-way traffic",
   "ഒറ്റദിശ ഗതാഗതം"
  ],
  "action": [
   "Follow the indicated rightward one-way direction",
   "സൂചിപ്പിച്ച വലത്തോട്ടുള്ള ഏകദിശാ ഗതാഗതം പാലിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "one-way-left",
  "category": "mandatory",
  "art": "oneway:left",
  "name": [
   "One-way traffic to the left",
   "ഇടത്തോട്ടുള്ള ഒറ്റദിശ ഗതാഗതം"
  ],
  "action": [
   "Follow the indicated left direction",
   "സൂചിപ്പിച്ച ഇടത് ദിശയിൽ മാത്രം സഞ്ചരിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "load-limit",
  "category": "mandatory",
  "art": "limit:5t",
  "name": [
   "Weight limit 5 tonnes",
   "ഭാരപരിധി 5 ടൺ"
  ],
  "action": [
   "Do not enter with a vehicle exceeding the displayed weight limit",
   "പ്രദർശിപ്പിച്ച ഭാരപരിധി കവിയുന്ന വാഹനവുമായി പ്രവേശിക്കരുത്"
  ],
  "source": "signs"
 },
 {
  "id": "restriction-end",
  "category": "mandatory",
  "art": "end",
  "name": [
   "End of restriction",
   "നിയന്ത്രണം അവസാനിക്കുന്നു"
  ],
  "action": [
   "Recognise that the earlier signed restriction ends here; obey other rules",
   "നേരത്തേ അടയാളപ്പെടുത്തിയ നിയന്ത്രണം ഇവിടെ അവസാനിക്കുന്നു; മറ്റ് നിയമങ്ങൾ പാലിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "compulsory-horn",
  "category": "direction",
  "art": "blue:horn",
  "name": [
   "Sound horn",
   "ഹോൺ മുഴക്കുക"
  ],
  "action": [
   "Give a short warning as directed",
   "നിർദ്ദേശപ്രകാരം ചെറിയ മുന്നറിയിപ്പ് ഹോൺ മുഴക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "cattle",
  "category": "caution",
  "art": "warn:cattle",
  "name": [
   "Cattle ahead",
   "കന്നുകാലികൾ റോഡിലുണ്ടാകാം"
  ],
  "action": [
   "Reduce speed and watch for animals",
   "വേഗം കുറച്ച് മൃഗങ്ങളെ ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "falling-rocks",
  "category": "caution",
  "art": "warn:rocks",
  "name": [
   "Falling rocks",
   "പാറക്കല്ലുകൾ വീഴാൻ സാധ്യത"
  ],
  "action": [
   "Drive carefully and watch for debris",
   "ശ്രദ്ധയോടെ ഓടിച്ച് റോഡിലെ പാറക്കല്ലുകൾ ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "ferry",
  "category": "caution",
  "art": "warn:ferry",
  "name": [
   "Ferry ahead",
   "കടത്തുവള്ളം മുന്നിൽ"
  ],
  "action": [
   "Slow and follow the ferry approach instructions",
   "വേഗം കുറച്ച് കടത്തുകേന്ദ്രത്തിലെ നിർദ്ദേശങ്ങൾ പാലിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "median-gap",
  "category": "caution",
  "art": "warn:median",
  "name": [
   "Gap in median",
   "റോഡ് വിഭജനത്തിൽ വിടവ്"
  ],
  "action": [
   "Watch for crossing and turning vehicles",
   "മുറിച്ചുകടക്കുന്ന വാഹനങ്ങളെയും തിരിയുന്ന വാഹനങ്ങളെയും ശ്രദ്ധിക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "major-road",
  "category": "caution",
  "art": "warn:major",
  "name": [
   "Major road ahead",
   "പ്രധാന റോഡ് മുന്നിൽ"
  ],
  "action": [
   "Yield before entering the major road",
   "പ്രധാന റോഡിലേക്ക് പ്രവേശിക്കുന്നതിന് മുമ്പ് വഴി നൽകുക"
  ],
  "source": "signs"
 },
 {
  "id": "highway-destination",
  "category": "highway",
  "art": "guide:destination",
  "name": [
   "Advance destination sign",
   "മുൻകൂട്ടിയുള്ള ലക്ഷ്യസ്ഥാന സൂചന"
  ],
  "action": [
   "Read the route information and choose the correct lane early",
   "വഴിവിവരങ്ങൾ വായിച്ച് നേരത്തേ ശരിയായ പാത തിരഞ്ഞെടുക്കുക"
  ],
  "source": "signs"
 },
 {
  "id": "highway-direction",
  "category": "highway",
  "art": "guide:direction",
  "name": [
   "Directional guide sign",
   "ദിശാസൂചക ബോർഡ്"
  ],
  "action": [
   "Follow the indicated destination direction safely",
   "സൂചിപ്പിച്ച ലക്ഷ്യസ്ഥാന ദിശയിൽ സുരക്ഷിതമായി പോകുക"
  ],
  "source": "signs"
 }
].map(s=>({...s,name:s.name as Pair,action:s.action as Pair,source:s.source==="rules"?rulesSource:signSource}));
