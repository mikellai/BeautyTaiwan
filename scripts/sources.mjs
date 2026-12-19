import { writeFileSync } from "node:fs";
import { trips } from "../src/content/trips.ts";
let page = `<!doctype html><html lang="zh-Hant-TW"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>台灣遊樂園｜內容來源</title><style>body{font:18px/1.8 system-ui,sans-serif;background:#fffcf2;color:#392b28;max-width:760px;margin:3em auto;padding:0 1.2em}a{color:#095965}h2{border-bottom:2px solid #d9ebd9}</style><a href="./#/settings">回設定</a><h1>台灣遊樂園・內容來源</h1><p>地圖改作自<a href="https://data.gov.tw/dataset/7442">內政部國土測繪中心縣市界線 1140318</a>，依<a href="https://data.gov.tw/license">政府資料開放授權條款第 1 版</a>使用。以下來源供文字查核，場景為自製示意插畫，沒有取用來源網站的照片。</p>`;
for (const id of Object.keys(trips)) {
  const guide = (await import("../src/content/guides/" + id + ".ts")).default;
  page += "<h2>" + trips[id].name + "</h2><ul>";
  for (const item of Object.values({ ...guide.places, ...guide.foods })) {
    const url = new URL(item.source);
    if (url.protocol !== "https:") throw Error();
    page +=
      '<li><a href="' +
      url.href +
      '">' +
      item.name +
      "</a>　" +
      url.hostname +
      "</li>";
  }
  page += "</ul>";
}
writeFileSync(
  "public/sources.html",
  page + '<p><a href="lucide-LICENSE.txt">介面圖示授權</a></p></html>',
);
