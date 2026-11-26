`use strict`;


const mainItems = [
  "鶏の唐揚げ","ハンバーグ","豚の生姜焼き"," とんかつ","鶏の照り焼き","チキン南蛮",
  "肉じゃが","回鍋肉","麻婆豆腐","餃子","豚キムチ","酢豚","鮭の塩焼き","サバの味噌煮",
  "ブリの照り焼き","アジフライ","エビフライ","オムレツ","揚げ出し豆腐","ロールキャベツ"
]
const mainButton = document.getElementById(`main-btn`);
const resultMainDivision = document.getElementById(`result-main-area`);



mainButton.addEventListener(
  `click`,
  () => {
    const mainIndex = Math.floor(Math.random() * mainItems.length);
    resultMainDivision.textContent = mainItems[mainIndex];
  }
)






const subItems = [
  "ほうれん草のおひたし","きんぴらごぼう","ポテトサラダ","マカロニサラダ","ひじきの煮物",
  "切り干し大根の煮物","かぼちゃの煮物","ほうれん草の胡麻和え","小松菜の煮浸し","冷奴",
  "茶碗蒸し","だし巻き卵","茄子の揚げびたし","無限キュウリ","大根サラダ","コールスロー",
  "ブロッコリーのサラダ","もやしのナムル","キノコのソテー","筑前煮"
]
const subButton = document.getElementById(`sub-btn`);
const resultSubDivision = document.getElementById(`result-sub-area`);

subButton.addEventListener(
  `click`,
  () => {
    const subIndex = Math.floor(Math.random() * mainItems.length);
    resultSubDivision.textContent = subItems[subIndex];
  }
)

const soupItems = [
  "豆腐とわかめの味噌汁","なめこの味噌汁","あさりの味噌汁","大根と油揚げの味噌汁","ほうれん草の味噌汁",
  "豚汁","けんちん汁","かきたま汁","お吸い物","しじみ汁","コンソメスープ","オニオングラタンスープ","ミネストローネ",
  "コーンスープ","ポタージュスープ","野菜スープ","わかめスープ","卵スープ","春雨スープ","酸辣湯"
]
const soupButton = document.getElementById(`soup-btn`);
const resultSoupDivsion = document.getElementById(`result-soup-area`);

soupButton.addEventListener(
  `click`,
  () => {
    const soupIndex = Math.floor(Math.random() * soupItems.length);
    resultSoupDivsion.textContent = soupItems[soupIndex];
  }
)

const noodleItems = [
  "きつねうどん","カレーうどん","焼きうどん","ざるそば","天ぷらそば","醬油ラーメン","味噌ラーメン",
  "塩ラーメン","豚骨ラーメン","つけ麺","焼きそば","冷やし中華","担々麺","あんかけ焼きそば","ナポリタン","ミートソーススパゲティ",
  "カルボナーラ","ペペロンチーノ","ジェノベーゼパスタ","明太子パスタ",
]
const noodleButton = document.getElementById(`noodle-btn`);
const resultNoodleDivision = document.getElementById(`result-noodle-area`);

noodleButton.addEventListener(
  `click`,
  () => {
    const noodleIndex = Math.floor(Math.random() * noodleItems.length);
    resultNoodleDivision.textContent = noodleItems[noodleIndex];
  }
)

const donburiItems = [
  "親子丼","牛丼","かつ丼","天丼","豚丼","海鮮丼","鉄火丼","ネギトロ丼","ポキ丼","うな丼","中華丼",
  "麻婆丼","天津飯","ロコモコ","ビビンバ","タコライス","そぼろ丼","焼き鳥丼","かき揚げ丼","カレーライス"
]
const donburiButton = document.getElementById(`donburi-btn`);
const resultDonburiDivision = document.getElementById(`result-donburi-area`)

donburiButton.addEventListener(
  `click`,
  () => {
    const donburiIndex = Math.floor(Math.random() * donburiItems.length);
    resultDonburiDivision.textContent = donburiItems[donburiIndex];
  }
)