import { base, path } from "./business";
const pages=["signs-practice","signs-practice/road-signs","signs-practice/practice-test"];
export default function sitemap() {
  return [0,1].flatMap(m=>[{url:base+path(0,m)},...pages.map(page=>({url:base+path(0,m).replace(/\/$/,"")+"/"+page}))]);
}
