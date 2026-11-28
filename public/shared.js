/* © seoyuha. All rights reserved. 무단 복제·배포·수정 금지
   잉글리시 미니골프 — 서버와 화면이 함께 쓰는 규칙·맵·문제·물리 */
(function (root) {
  'use strict';

  /* ---------- 골프공 40종 [이모지, 이름, 소리, 희귀도 1일반 2희귀 3전설] ---------- */
  const BALLS = [['⚪','기본 골프공','딱!',1],['🍩','도넛','말랑~',1],['🦆','고무 오리','꽥!',1],['🎲','주사위','데굴데굴',1],['🍳','계란 프라이','지글!',1],['🥟','만두','쫀득!',1],['🍉','수박','통!',1],['🧦','양말 뭉치','킁킁…',1],['🍿','팝콘','팡!',1],['⏰','알람시계','따르릉!',2],['🐹','햄스터 볼','찍찍!',2],['🧻','휴지 뭉치','뽀송~',1],['🍙','주먹밥','냠!',1],['🪐','행성','우우웅~',3],['🥔','감자','포슬!',1],['🧀','치즈 바퀴','치~즈',1],['🐡','복어','뿌우!',2],['🍑','복숭아','뽀용!',1],['⛄','눈사람 머리','부르르',2],['🍪','쿠키','바삭!',1],['💎','보석','반짝!',3],['🐌','달팽이','느릿…',2],['🎈','풍선','삐융~',1],['🎃','호박','쿵!',1],['🥐','크루아상','파삭!',1],['🍔','햄버거','꿀꺽!',1],['🐸','개구리','개굴!',2],['🦔','고슴도치','따끔!',2],['🐧','펭귄','뒤뚱!',2],['🍦','아이스크림','사르르~',1],['🧸','곰인형','폭신!',2],['🌵','선인장','찌릿!',2],['🐙','문어','흐물~',3],['🍡','경단','쫄깃!',1],['🍊','귤','상큼!',1],['🥚','날달걀','조심조심!',2],['🐷','돼지 저금통','짤랑!',2],['🍓','딸기','톡!',1],['🪀','요요','휘리릭!',2],['🐣','병아리','삐약!',3]];
  const RW = {1:10, 2:4, 3:1};
  const RNAME = {1:'일반', 2:'희귀', 3:'전설'};
  function drawBall(except) {
    const pool = BALLS.map((b,i)=>i).filter(i=>i!==except);
    let t = pool.reduce((s,i)=>s+RW[BALLS[i][3]],0), r = Math.random()*t;
    for (const i of pool) { r -= RW[BALLS[i][3]]; if (r <= 0) return i; }
    return pool[0];
  }

  /* ---------- 영어 대사 ---------- */
  const LINES = ['Nice shot!','Good luck!','Oops!','So close!','Wow!',"Let's go!",'Watch this!','Thank you!',"You're good!",'Hurry up!','Help me!','Yay, I did it!','Hey!','Sorry!'];

  /* ---------- 단원별 문제 [문제, [정답, 오답, 오답]] — 정답은 항상 첫 번째에 쓰고, 화면에서는 섞여 나와요 ---------- */
  const UNITS = ['1단원 자기소개','2단원 생일·날짜','3단원 지난 일','4단원 물건 주인','5단원 장래 희망','6단원 시간·일과','7단원 비교','8단원 제안하기','9단원 길 찾기','10단원 음식','11단원 전통문화','12단원 환경'];
  const Q = {
    1: [["Where are you ___? — I'm from Korea.",['from','to','at']],['"반가워" in English?',['Nice to meet you.','See you later.','Excuse me.']],["What's your name?",['My name is Mina.',"I'm fine.","It's Monday."]],['How are you?',["I'm good, thanks.","I'm from Canada.","It's a cat."]],["I'm ___ Canada.",['from','in to','on']],['"캐나다에서 왔어" in English?',["I'm from Canada.",'I like Canada.','I go to Canada.']],['Where is he from?',["He's from China.","He's twelve.","He's tall."]],['"만나서 반가워" — 대답으로 알맞은 것은?',['Nice to meet you, too.','Goodbye.',"You're welcome."]]],
    2: [['When is your birthday?',["It's May 5th.","I'm 12.","It's sunny."]],['"3월" in English?',['March','May','Monday']],['"12월" in English?',['December','November','October']],['"1일" — 날짜로 읽으면?',['first','one day','once']],['My birthday is ___ July.',['in','at','on the']],['"2월" in English?',['February','Friday','fourth']],['"3일" — 날짜로 읽으면?',['third','three','thirty']],['When is the party?',["It's on June 10th.","It's in the park.","It's my party."]]],
    3: [['What ___ you do yesterday?',['did','do','are']],['I ___ soccer last weekend.',['played','play','playing']],['I went ___ the zoo.',['to','at','on']],['"어제" in English?',['yesterday','tomorrow','today']],['What did you do last weekend?',['I visited my grandma.','I visit my grandma.','I will visit my grandma.']],['go의 과거형은?',['went','goed','gone']],['I ___ a movie yesterday.',['watched','watch','watching']],['"지난 주말" in English?',['last weekend','next weekend','this weekend']]],
    4: [['Whose cap is this?',["It's Mina's.","It's blue.",'Yes, it is.']],['"내 것" in English?',['mine','my','me']],['Is this yours?',["Yes, it's mine.","I'm twelve.",'No, thanks.']],['"그의 것" in English?',['his','he','him']],['Whose bag is that?',["It's Tom's.","It's big.","It's on the desk."]],['"그녀의 것" in English?',['hers','she','her is']],['Is this your pen? — No, it ___ mine.',["isn't","aren't","don't"]],['"이 우산은 누구 거야?"',['Whose umbrella is this?','Where is the umbrella?','What is this umbrella?']]],
    5: [['What do you want to be?',['I want to be a cook.',"I'm a student.",'I like pizza.']],['"과학자" in English?',['scientist','singer','soldier']],['"작가" in English?',['writer','waiter','painter']],['I want to ___ a doctor.',['be','am','is']],['"경찰관" in English?',['police officer','pilot','painter']],['Why do you want to be a vet?',['I like animals.','I like cars.',"I'm a vet."]],['"요리사" in English?',['cook','cooker','cookie']],['"우주 비행사" in English?',['astronaut','artist','athlete']]],
    6: [['What time do you get up?',["At 7 o'clock.",'On Monday.','In the park.']],['I ___ breakfast at 8.',['eat','eats','eating']],['"자다" in English?',['go to bed','go to school','get up']],['What time is it?',["It's 3:30.","It's Friday.","It's my watch."]],['"7시 30분"을 영어로?',['seven thirty','seven thirteen','thirty seven']],['I go to school ___ 8:30.',['at','in','on']],['"숙제하다" in English?',['do my homework','go home','make a home']],['"일어나다" in English?',['get up','go up','give up']]],
    7: [['An elephant is ___ than a dog.',['bigger','big','biggest']],['Who is taller?',['Tom is taller.','Tom is tall.','Tom is short.']],['A cheetah is ___ than a turtle.',['faster','fast','slow']],['big의 비교급은?',['bigger','biger','more big']],['"더 무거운" in English?',['heavier','heavyer','more heavy']],['Which is longer, the river or the road?',['The river is longer.','The river is long.','Yes, it is.']],['A mouse is ___ than a cat.',['smaller','small','smallest']],['"더 빠른" in English?',['faster','fastest','more fast']]],
    8: [["Why don't we play badminton?",['Sounds good.',"I'm fine.","It's mine."]],['"~하는 게 어때?"',['How about ~?','What is ~?','Where is ~?']],["Let's go swimming!",["Okay, let's go.","I'm 12.","It's a pen."]],["Let's play soccer. — 거절하는 말은?",["Sorry, I can't.",'Sounds great!',"Okay, let's."]],["Why don't we ___ a movie?",['watch','watches','watching']],['How about going on a picnic?',['Good idea!','At 3 o\'clock.',"It's mine."]],['"우리 같이 ~하자"',["Let's ~.",'I want ~.','Can I ~?']],['"좋은 생각이야!" in English?',['Good idea!','Good night!','Good job!']]],
    9: [['Go straight and turn ___. (오른쪽)',['right','left','back']],['How can I get to the bank?',['Go straight one block.',"It's 3 o'clock.",'I like banks.']],["It's ___ the bakery. (옆에)",['next to','behind','under']],['"왼쪽으로 돌아" in English?',['Turn left.','Turn right.','Go straight.']],['"쭉 가세요" in English?',['Go straight.','Go back.','Stop here.']],['Where is the post office?',["It's across from the park.","It's very big.","It's a letter."]],["It's ___ the library and the school. (사이에)",['between','next','on']],['"두 블록 가세요" in English?',['Go two blocks.','Go two times.','Turn two.']]],
    10: [['What would you like?',["I'd like pizza.",'I like dogs.',"It's hot."]],['"맛있다" in English?',['delicious','dangerous','different']],['How about some salad?',['No, thanks.',"Yes, it's mine.",'At 7.']],["What's your favorite food?",['I like spaghetti.',"I'm hungry.","It's 3 o'clock."]],['Would you like some more?',['Yes, please.','Yes, I am.',"It's mine."]],['"배고파" in English?',["I'm hungry.","I'm full.","I'm happy."]],['"배불러" in English?',["I'm full.","I'm hungry.","I'm thirsty."]],["I'd like ___ bread, please.",['some','any','a lot']]],
    11: [['Hanbok is Korean traditional ___.',['clothes','food','music']],['"윷놀이" is a traditional ___.',['game','house','song']],['Kimchi is traditional Korean ___.',['food','clothes','dance']],['Hanok is a traditional Korean ___.',['house','food','game']],['"전통적인" in English?',['traditional','national','natural']],['What is this? — It\'s a ___. (부채)',['fan','pan','fun']],['Have you ever ___ hanbok?',['worn','wear','wears']],['"한국의 전통 음악" in English?',['Korean traditional music','Korean popular food','Korean modern art']]],
    12: [['We should ___ water.',['save','waste','throw']],['"재활용하다" in English?',['recycle','reuse','refuse']],['Turn ___ the lights.',['off','on','up']],['"환경" in English?',['environment','experiment','entertainment']],['We should not ___ trash on the street.',['throw','pick','clean']],['What should we do for the Earth?',['We should use less plastic.','We should use more plastic.','I like the Earth.']],['"걸어서 가자" — 환경을 위한 말은?',["Let's walk.","Let's drive.","Let's fly."]],['"쓰레기" in English?',['trash','treasure','track']]]
  };
  function pickQ(unit) {
    const u = unit === 0 ? 1 + Math.floor(Math.random()*12) : unit;
    const arr = Q[u], q = arr[Math.floor(Math.random()*arr.length)];
    const idx = [0,1,2].sort(()=>Math.random()-.5);
    return { t: q[0], o: idx.map(i=>q[1][i]), a: idx.indexOf(0), u };
  }

  /* ---------- 맵 10종 (그래픽 시안 코스, 1000×563 좌표) ----------
     path: 코스 가운데 줄 [x, y, 반폭]. 공은 이 띠 안에서만 굴러가요.
     objs: s=코스 처음(0)~끝(1) 위치, o=가운데(0)에서 옆으로(-1~1). x,y가 있으면 그 자리 그대로.
       bump 튕기는 범퍼 · block 막힌 장애물 · water 빠지면 구조 퀴즈 · slow 느려지는 곳 · ice 미끄러운 곳
       boost 가속대 · grav 빨아들이는 소용돌이(가운데에 빠지면 구조 퀴즈) · portal 순간이동
       mov 코스를 가로질러 왔다 갔다 · spin 돌아가는 막대 · tail 휘두르는 공룡 꼬리 */
  const W = 1000, H = 563;
  const MAPS = [
  {name:'교실 책상',icon:'📚',lv:'쉬움',par:3,time:120,fric:.982,wLabel:'우유',tee:[160,442],hole:[918,86],
   path:[[105,445,55],[220,438,58],[300,370,52],[360,305,45],[440,272,40],[500,232,52],[600,212,52],[655,160,44],[705,110,44],[780,92,52],[870,105,52],[918,88,42]],
   objs:[{t:'water',s:.13,o:-.55,r:17,img:'milk_spill'},{t:'bump',s:.24,o:-.4,r:17,img:'eraser',e:1.3},{t:'boost',x:405,y:278,r:26},{t:'block',x:612,y:190,r:22},
     {t:'slow',s:.6,o:-.45,r:22,img:'eraser_crumbs'},{t:'block',s:.72,o:-.35,r:17,img:'stationery_cup'},{t:'mov',s:.86,r:16,img:['book1','book2','book3'],sp:.03}],
   qb:[[.42,-.2],[.93,.35]],desc:'연필·지우개가 있는 교실 책상 코스, 지우개 범퍼, 우유 웅덩이, 왔다 갔다 하는 책'},
  {name:'캔디 랜드',icon:'🍬',lv:'쉬움',par:3,time:120,fric:.982,wLabel:'초콜릿',tee:[150,438],hole:[928,92],
   path:[[90,445,55],[240,400,58],[290,330,50],[340,280,48],[430,250,55],[530,212,50],[620,182,46],[720,160,44],[810,130,44],[890,102,44],[928,92,40]],
   objs:[{t:'bump',s:.13,o:.45,r:18,img:'jelly_green',e:1.55},{t:'boost',x:360,y:268,r:30},{t:'bump',x:500,y:255,r:28,e:1.5},{t:'water',s:.47,o:-.55,r:18,img:'chocolate_pool'},
     {t:'bump',s:.62,o:.4,r:17,img:'gummy_bear',e:1.5},{t:'block',s:.77,o:-.35,r:15,img:'lollipop'},{t:'bump',s:.88,o:.35,r:16,img:'macarons',e:1.4}],
   qb:[[.3,-.3],[.72,.05]],desc:'젤리·곰젤리 범퍼가 통통, 초콜릿 웅덩이, 사탕 장애물'},
  {name:'급식실',icon:'🍱',lv:'쉬움',par:3,time:120,fric:.982,wLabel:'국물',tee:[188,385],hole:[910,132],
   path:[[100,400,60],[220,395,62],[330,380,58],[430,345,50],[520,312,48],[620,292,48],[720,292,52],[820,282,52],[890,240,48],[920,182,44],[910,135,42]],
   objs:[{t:'bump',s:.1,o:-.45,r:16,img:'rice_ball',e:1.3},{t:'water',s:.22,o:.5,r:21,img:'soup'},{t:'block',s:.38,o:-.4,r:16,img:'milk_carton'},
     {t:'mov',s:.53,r:16,img:['spoon'],sp:.03},{t:'block',x:725,y:322,r:26},{t:'bump',x:866,y:230,r:28,e:1.25}],
   qb:[[.3,.1],[.68,-.3]],desc:'식판 코스, 국물 웅덩이, 왔다 갔다 숟가락, 주먹밥·샌드위치 장애물'},
  {name:'해적섬',icon:'🏴‍☠️',lv:'보통',par:4,time:180,fric:.982,wLabel:'바다',tee:[158,388],hole:[928,105],
   path:[[100,398,55],[200,360,55],[280,300,48],[370,265,44],[460,250,44],[530,200,40],[590,152,38],[680,136,40],[760,150,40],[840,122,44],[928,105,44]],
   objs:[{t:'block',s:.45,o:-.5,r:15,img:'barrel'},{t:'boost',x:280,y:286,r:30},{t:'block',x:395,y:226,r:26},{t:'water',s:.66,o:.55,r:15,img:'water_jet'},
     {t:'grav',s:.2,o:.45,r:16,R:45,img:'whirlpool'},{t:'block',s:.78,o:.45,r:16,img:'rocks'},{t:'bump',s:.88,o:-.4,r:15,img:'spring_pad',e:1.5}],
   qb:[[.33,-.25],[.93,.35]],desc:'바닷가 해적 코스, 바다 소용돌이, 가속대, 술통·바위 장애물'},
  {name:'얼음 왕국',icon:'❄️',lv:'보통',par:4,time:180,fric:.989,wLabel:'얼음물',tee:[165,405],hole:[928,92],
   path:[[100,412,52],[220,385,52],[290,315,46],[390,272,44],[450,205,40],[540,175,40],[640,200,40],[720,190,40],[790,140,38],[860,110,38],[928,95,40]],
   objs:[{t:'bump',s:.16,o:.45,r:17,img:'snowman',e:1.2},{t:'boost',s:.3,o:0,r:22,img:'ice_boost'},{t:'slow',s:.45,o:-.35,r:22,img:'snowdrift'},
     {t:'water',s:.55,o:.55,r:16,img:'whirlpool'},{t:'block',s:.66,o:-.4,r:15,img:'ice_crystals'},{t:'mov',s:.8,r:15,img:['penguin'],sp:.035}],
   qb:[[.36,.3],[.9,-.3]],desc:'쭉 미끄러지는 얼음 코스, 눈사람 범퍼, 눈더미, 얼음 구멍, 뒤뚱 펭귄'},
  {name:'목욕탕',icon:'🛁',lv:'보통',par:4,time:180,fric:.986,wLabel:'탕',tee:[208,462],hole:[885,128],
   path:[[120,470,62],[250,450,60],[290,380,54],[330,322,50],[420,290,50],[480,255,48],[540,235,48],[620,245,48],[700,215,46],[780,180,46],[840,150,46],[887,128,46]],
   objs:[{t:'bump',s:.12,o:-.45,r:18,img:'rubber_duck',e:1.6},{t:'boost',s:.25,o:0,r:22,img:'water_boost'},{t:'ice',s:.42,o:.3,r:28,img:'soap_foam'},
     {t:'water',s:.55,o:-.55,r:19,img:'hot_tub'},{t:'mov',s:.7,r:15,img:['toothbrush1','toothbrush2','toothbrush3'],sp:.03},{t:'bump',s:.86,o:.4,r:15,img:'soap',e:1.3}],
   qb:[[.33,-.3],[.92,.3]],desc:'목욕탕 물길 코스, 고무 오리 범퍼, 미끄러운 비누 거품, 뜨거운 탕, 칫솔'},
  {name:'공룡 계곡',icon:'🦖',lv:'보통',par:4,time:180,fric:.982,wLabel:'용암',tee:[208,445],hole:[888,130],
   path:[[120,452,60],[240,420,58],[280,350,52],[350,302,48],[420,272,46],[460,222,44],[520,200,44],[600,176,44],[660,156,40],[740,150,40],[800,136,40],[888,130,44]],
   objs:[{t:'bump',s:.13,o:.45,r:17,img:'dinosaur_egg',e:1.35},{t:'water',s:.3,o:-.55,r:17,img:'lava_grate'},{t:'tail',s:.48,side:1,sp:.024},
     {t:'block',s:.66,o:.45,r:16,img:'fossil'},{t:'slow',s:.76,o:-.3,r:20,img:'footprint'},{t:'bump',s:.88,o:.35,r:15,img:'triceratops',e:1.25}],
   qb:[[.38,.3],[.82,-.35]],desc:'공룡 계곡 코스, 휘두르는 공룡 꼬리, 용암 구멍, 공룡알 범퍼'},
  {name:'놀이공원',icon:'🎡',lv:'어려움',par:5,time:240,fric:.982,wLabel:'분수',tee:[202,455],hole:[885,128],
   path:[[130,470,62],[240,440,60],[270,370,54],[330,330,54],[420,300,50],[470,250,48],[540,220,48],[620,240,48],[700,215,46],[780,185,46],[840,150,46],[887,128,46]],
   objs:[{t:'bump',s:.13,o:.45,r:17,img:'spring',e:1.6},{t:'boost',s:.27,o:0,r:22,img:'pink_boost'},{t:'spin',s:.42,o:0,len:100,sp:.025},
     {t:'portal',s:.55,o:.4,s2:.76,o2:-.35},{t:'bump',s:.66,o:-.4,r:16,img:'star_bumper',e:1.5},{t:'water',s:.86,o:.55,r:16,img:'water_jet'}],
   qb:[[.2,-.35],[.92,-.3]],desc:'놀이공원 다리 코스, 돌아가는 막대, 순간이동 포털, 별 범퍼, 분수'},
  {name:'도서관',icon:'📖',lv:'어려움',par:5,time:240,fric:.982,wLabel:'잉크',tee:[160,392],hole:[925,92],
   path:[[95,405,55],[210,380,55],[300,340,50],[400,310,46],[500,285,44],[580,250,44],[620,190,40],[700,165,40],[790,140,40],[860,110,40],[925,95,40]],
   objs:[{t:'block',s:.14,o:.45,r:16,img:'book_stack'},{t:'mov',s:.3,r:15,img:['book1','book2','book3'],sp:.032},{t:'boost',x:540,y:272,r:28},
     {t:'bump',s:.52,o:-.4,r:15,img:'magic_book',e:1.35},{t:'boost',x:640,y:166,r:28},{t:'slow',s:.74,o:.35,r:20,img:'open_book'},{t:'block',s:.86,o:-.4,r:15,img:'globe'}],
   qb:[[.4,.3],[.94,-.3]],desc:'도서관 보라 융단 코스, 날아다니는 책, 가속대, 마법책 범퍼'},
  {name:'우주 기지',icon:'⭐',lv:'어려움',par:5,time:240,fric:.989,wLabel:'블랙홀',tee:[205,440],hole:[862,118],
   path:[[125,455,62],[240,440,58],[280,370,54],[310,320,50],[380,290,50],[440,250,48],[500,215,48],[580,205,48],[660,195,46],[730,160,46],[800,130,46],[862,118,46]],
   objs:[{t:'bump',s:.13,o:-.45,r:18,img:'ringed_planet',e:1.35},{t:'portal',s:.26,o:.45,s2:.46,o2:-.4},{t:'bump',x:452,y:292,r:16,e:1.4},
     {t:'grav',s:.72,o:.5,r:16,R:45,img:'black_hole'},{t:'bump',s:.56,o:-.5,r:15,img:'meteor',e:1.4},{t:'mov',s:.88,r:16,img:['ufo'],sp:.03}],
   qb:[[.38,.2],[.94,-.3]],desc:'우주 기지 코스, 잘 안 멈추는 무중력, 블랙홀, 웜홀, 행성 범퍼, UFO'}
  ];

  /* 코스 길이 늘리기: 3D 화면에서는 모든 좌표를 SC배로 넓혀요(공·코스 폭은 그대로). 파와 제한 시간도 함께 늘어나요. */
  const SC = 2;
  MAPS.forEach(m => {
    m.path = m.path.map(([x, y, w]) => [x * SC, y * SC, w * 1.1]);
    m.tee = [m.tee[0] * SC, m.tee[1] * SC]; m.hole = [m.hole[0] * SC, m.hole[1] * SC];
    m.objs.forEach(o => { if (o.x != null) { o.x *= SC; o.y *= SC; } });
    m.par += 1; m.time += 60;
  });
  /* 코스 미리 계산: 길이, 물체 자리 */
  function prepMap(m) {
    const P = m.path, segs = [];
    let L = 0;
    for (let i = 0; i < P.length - 1; i++) { const [x1,y1,w1] = P[i], [x2,y2,w2] = P[i+1], len = Math.hypot(x2-x1, y2-y1); segs.push({x1,y1,w1,x2,y2,w2,len,s0:L}); L += len; }
    m.segs = segs; m.len = L;
    m.at = (s, o) => { const d = Math.max(0, Math.min(1, s)) * L; let g = segs[segs.length-1]; for (const q of segs) if (d <= q.s0 + q.len) { g = q; break; }
      const f = g.len ? (d - g.s0) / g.len : 0, tx = (g.x2-g.x1)/(g.len||1), ty = (g.y2-g.y1)/(g.len||1), w = g.w1 + (g.w2-g.w1)*f;
      return { x: g.x1 + (g.x2-g.x1)*f - ty*w*(o||0), y: g.y1 + (g.y2-g.y1)*f + tx*w*(o||0), tx, ty, nx: -ty, ny: tx, w }; };
    m.objs.forEach(o => {
      if (o.x == null) { const a = m.at(o.s, o.o || 0); Object.assign(o, { x: a.x, y: a.y, tx: a.tx, ty: a.ty, nx: a.nx, ny: a.ny, w: a.w }); }
      else { const a = nearest(m, o.x, o.y); Object.assign(o, { tx: a.tx, ty: a.ty, nx: -a.ty, ny: a.tx, w: a.w }); }
      if (o.t === 'portal') { const b = m.at(o.s2, o.o2 || 0); o.x2 = b.x; o.y2 = b.y; o.r = 18; }
      if (o.t === 'tail') { const a = m.at(o.s, 0); o.px = a.x + a.nx * a.w * 0.92 * o.side; o.py = a.y + a.ny * a.w * 0.92 * o.side; o.base = Math.atan2(-a.ny * o.side, -a.nx * o.side); o.len = a.w * 1.05; }
    });
    m.qbp = m.qb.map(([s, o]) => { const a = m.at(s, o); return [a.x, a.y]; });
    m.wp = P.map(p => [p[0], p[1]]);
    m.wps = [0].concat(segs.map(g => (g.s0 + g.len) / L));
    return m;
  }
  function nearest(m, x, y) { let best = null, bd = 1e9; for (const g of m.segs) { const vx = g.x2-g.x1, vy = g.y2-g.y1; let t = ((x-g.x1)*vx + (y-g.y1)*vy) / (vx*vx + vy*vy || 1); t = Math.max(0, Math.min(1, t));
      const cx = g.x1 + vx*t, cy = g.y1 + vy*t, d = Math.hypot(x-cx, y-cy); if (d < bd) { bd = d; best = { cx, cy, d, t, g, w: g.w1 + (g.w2-g.w1)*t, tx: vx/(g.len||1), ty: vy/(g.len||1) }; } } return best; }
  /* 코스 띠 안쪽까지 남은 거리(양수=안쪽) */
  function laneDepth(m, x, y) { let best = -1e9, info = null; for (const g of m.segs) { const vx = g.x2-g.x1, vy = g.y2-g.y1; let t = ((x-g.x1)*vx + (y-g.y1)*vy) / (vx*vx + vy*vy || 1); t = Math.max(0, Math.min(1, t));
      const cx = g.x1 + vx*t, cy = g.y1 + vy*t, d = Math.hypot(x-cx, y-cy), w = g.w1 + (g.w2-g.w1)*t; if (w - d > best) { best = w - d; info = { cx, cy, d, w }; } } return { depth: best, info }; }
  MAPS.forEach(prepMap);

  /* ---------- 이벤트 ---------- */
  const EVENTS = { wind:['🌬️ 돌풍!','12초 동안 바람이 공을 밀어요',12], golden:['⭐ 골든 타임!','20초 동안 영어 정답 점수 2배',20], chest:['🎁 보물 상자 등장!','먼저 닿으면 보물 퀴즈 (+3점)',25], magnet:['🧲 홀컵 자석!','12초 동안 홀컵이 커져요',12], speed:['⚡ 스피드 퀴즈!','먼저 맞힌 3명 +2점',15] };

  function golfPts(st, par) {
    if (st === 1) return [5,'홀인원'];
    const d = st - par;
    if (d <= -2) return [4,'이글']; if (d === -1) return [3,'버디']; if (d === 0) return [2,'파'];
    if (d === 1) return [1,'보기']; if (d === 2) return [0,'더블 보기']; if (d === 3) return [-1,'트리플 보기'];
    return [-2,'아쉬워요'];
  }

  /* ---------- 물리 ---------- */
  const BR = 8, MAXPOW = 20;
  const holeR = ev => ev && ev.type === 'magnet' ? 28 : 14;
  function fricAt(p, m) { let f = m.fric; for (const o of m.objs) { if ((o.t === 'slow' || o.t === 'ice') && Math.hypot(p.x-o.x, p.y-o.y) < o.r + 4) f = o.t === 'slow' ? .93 : .993; } return f; }
  function movPos(o, tick) { const A = Math.max(0, o.w - o.r - 6), k = Math.sin(tick * o.sp) * A; return [o.x + o.nx * k, o.y + o.ny * k]; }
  function spinSeg(o, tick) { const a = tick * o.sp, c = Math.cos(a) * o.len / 2, s = Math.sin(a) * o.len / 2; return [o.x - c, o.y - s, o.x + c, o.y + s]; }
  function tailSeg(o, tick) { const a = o.base + Math.sin(tick * o.sp) * 1.0; return [o.px, o.py, o.px + Math.cos(a) * o.len, o.py + Math.sin(a) * o.len, a]; }
  function circleHit(p, cx, cy, r, e) { let dx = p.x-cx, dy = p.y-cy, d = Math.hypot(dx, dy) || 1; if (d >= r + BR) return false; dx /= d; dy /= d; p.x = cx + dx*(r+BR); p.y = cy + dy*(r+BR); const vn = p.vx*dx + p.vy*dy; if (vn < 0) { p.vx -= (1+e)*vn*dx; p.vy -= (1+e)*vn*dy; } return true; }
  function segHit(p, s, rad, e) { const [x1,y1,x2,y2] = s, vx = x2-x1, vy = y2-y1; let t = ((p.x-x1)*vx + (p.y-y1)*vy) / (vx*vx + vy*vy); t = Math.max(0, Math.min(1, t)); return circleHit(p, x1+vx*t, y1+vy*t, rad, e); }
  function laneFix(p, m) {
    const { depth, info } = laneDepth(m, p.x, p.y);
    if (depth >= BR) return false;
    const d = info.d || 1, nx = (p.x - info.cx) / d, ny = (p.y - info.cy) / d, lim = Math.max(0, info.w - BR);
    p.x = info.cx + nx * lim; p.y = info.cy + ny * lim;
    const vn = p.vx*nx + p.vy*ny; if (vn > 0) { p.vx -= 1.72*vn*nx; p.vy -= 1.72*vn*ny; }
    return true;
  }

  /* ctx = {tick, ev, cb:{fall(p,why), sink(p), qb(p,i), chest(p), sfx(p,txt)}} — 한 프레임(1/60초) */
  function step(p, m, ctx) {
    if (p.done || p.frozen) return;
    const tick = ctx.tick, ev = ctx.ev, cb = ctx.cb, sp = Math.hypot(p.vx, p.vy);
    const solids = () => {
      for (const o of m.objs) {
        if (o.t === 'bump') { if (circleHit(p, o.x, o.y, o.r, o.e || 1.35)) cb.sfx(p, null); }
        else if (o.t === 'block') circleHit(p, o.x, o.y, o.r, .7);
        else if (o.t === 'mov') { const [x, y] = movPos(o, tick); if (circleHit(p, x, y, o.r, 1.05)) cb.sfx(p, '퉁!'); }
        else if (o.t === 'spin') { if (segHit(p, spinSeg(o, tick), 8, .9)) cb.sfx(p, '팅!'); }
        else if (o.t === 'tail') { if (segHit(p, tailSeg(o, tick), 12, 1.1)) cb.sfx(p, '휘익!'); }
      }
    };
    if (sp > 0) { const n = Math.ceil(sp / 5); for (let i = 0; i < n; i++) { p.x += p.vx/n; p.y += p.vy/n; laneFix(p, m); solids(); } }
    else { solids(); laneFix(p, m); }
    if (sp === 0 && Math.hypot(p.vx, p.vy) > 0) { /* 움직이는 장애물에 밀림 */ }
    const f = fricAt(p, m);
    for (const o of m.objs) {
      const d = Math.hypot(p.x-o.x, p.y-o.y);
      if (o.t === 'boost' && d < o.r) { p.vx += o.tx * .5; p.vy += o.ty * .5; }
      if (o.t === 'grav' && d < o.R && d > 0 && Math.hypot(p.vx, p.vy) > .05) { const k = .16 * (1 - d / o.R); p.vx += (o.x-p.x)/d*k; p.vy += (o.y-p.y)/d*k; }
      if (o.t === 'grav' && d < o.r * .6) return cb.fall(p, o.img === 'black_hole' ? '블랙홀에 쏙!' : '소용돌이에 쏙!');
      if (o.t === 'water' && d < o.r * .8) return cb.fall(p, m.wLabel + '에 풍덩!');
      if (o.t === 'portal' && p.portalCd <= 0 && d < 16) { p.x = o.x2; p.y = o.y2; p.vx *= .5; p.vy *= .5; p.portalCd = 60; cb.sfx(p, '워프!'); }
    }
    p.portalCd--;
    if (ev && ev.type === 'wind' && Math.hypot(p.vx, p.vy) > .05) { p.vx += ev.wx * .05; p.vy += ev.wy * .05; }
    m.qbp.forEach((q, i) => { if (!p.qbGot[i] && Math.hypot(p.x-q[0], p.y-q[1]) < 22) { p.qbGot[i] = 1; cb.qb(p, i); } });
    if (ev && ev.type === 'chest' && !ev.claimed && Math.hypot(p.x-ev.cx, p.y-ev.cy) < 24) cb.chest(p);
    p.vx *= f; p.vy *= f;
    const s2 = Math.hypot(p.vx, p.vy), mg = ev && ev.type === 'magnet', hr = holeR(ev), hd = Math.hypot(p.x-m.hole[0], p.y-m.hole[1]);
    if (hd < hr) { if (s2 < (mg ? 11 : 8)) { p.done = true; p.vx = p.vy = 0; p.x = m.hole[0]; p.y = m.hole[1]; return cb.sink(p); } p.vx += (p.x-m.hole[0])*.05; p.vy += (p.y-m.hole[1])*.05; }
    else if (hd < hr + (mg ? 40 : 14) && s2 < (mg ? 4 : 2.5) && s2 > 0) { p.vx += (m.hole[0]-p.x)*.012; p.vy += (m.hole[1]-p.y)*.012; }
    if (s2 < .06) { p.vx = 0; p.vy = 0; }
  }

  /* 공끼리 충돌: 티샷 전 공끼리, 멈춘 공끼리는 무시 */
  function collideBalls(ps, onHit) {
    for (let i=0;i<ps.length;i++) for (let j=i+1;j<ps.length;j++) {
      const a=ps[i], b=ps[j];
      if (a.done||b.done||a.frozen||b.frozen) continue;
      if (a.strokes===0 && b.strokes===0) continue;
      const dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy);
      if (d>=BR*2 || d===0) continue;
      const sa=Math.hypot(a.vx,a.vy), sb=Math.hypot(b.vx,b.vy);
      if (sa<.05 && sb<.05) continue;
      const nx=dx/d, ny=dy/d, ov=BR*2-d;
      a.x-=nx*ov/2; a.y-=ny*ov/2; b.x+=nx*ov/2; b.y+=ny*ov/2;
      const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny; if (vn>=0) continue;
      const J=-(1+.9)*vn/2; a.vx-=J*nx; a.vy-=J*ny; b.vx+=J*nx; b.vy+=J*ny;
      const hit=sa>sb?a:b, got=hit===a?b:a; onHit(hit,got,Math.abs(vn));
    }
  }

  /* 컴퓨터 친구(테스트용) 길 찾기 */
  function clearPath(a, b, m) {
    for (let t = 0; t <= 1; t += .025) { const x = a[0]+(b[0]-a[0])*t, y = a[1]+(b[1]-a[1])*t;
      if (laneDepth(m, x, y).depth < BR + 3) return false;
      for (const o of m.objs) { const dd = Math.hypot(x-o.x, y-o.y); if ((o.t === 'block' || o.t === 'bump') && dd < o.r + BR + 2) return false; if (o.t === 'water' && dd < o.r + BR + 8) return false; if (o.t === 'grav' && dd < o.R * .75) return false; if (o.t === 'portal' && dd < 28) return false; } }
    return true;
  }
  function pathFr(a, b, m) { let s = 0, n = 0; for (let t = 0; t <= 1; t += .05) { s += 1 - fricAt({ x: a[0]+(b[0]-a[0])*t, y: a[1]+(b[1]-a[1])*t }, m); n++; } return s / n; }
  function botShot(p, m) {
    const L = m.wp.length - 1, offs = Math.random() < .5 ? [0, .35, -.35, .65, -.65] : [.35, -.35, 0, -.65, .65];
    const here = nearest(m, p.x, p.y), sHere = (here.g.s0 + here.t * here.g.len) / m.len;
    let tgt = null, last = false;
    if (clearPath([p.x, p.y], m.hole, m)) { tgt = m.hole; last = true; }
    for (let i = L; i >= 0 && !tgt; i--) { if (m.wps[i] < sHere - .02) break;
      for (const o of offs) { const a = m.at(m.wps[i], o); if (clearPath([p.x, p.y], [a.x, a.y], m)) { tgt = [a.x, a.y]; break; } } }
    if (!tgt) { for (let k = 1; k <= 6 && !tgt; k++) for (const o of offs) { const a = m.at(Math.min(1, sHere + .04 * k), o); if (clearPath([p.x, p.y], [a.x, a.y], m)) { tgt = [a.x, a.y]; break; } } }
    if (!tgt) { const a = m.at(Math.min(1, sHere + .05), 0); tgt = [a.x, a.y]; }
    const d = Math.hypot(tgt[0]-p.x, tgt[1]-p.y);
    const fr = pathFr([p.x, p.y], tgt, m), noise = (last ? Math.min(1, d/500) * .06 : .05) * (p.skill || 1);
    const ang = Math.atan2(tgt[1]-p.y, tgt[0]-p.x) + (Math.random()-.5)*2*noise;
    const pow = last ? Math.min(MAXPOW, d*fr*(0.95+Math.random()*.25)+1.4) : Math.min(MAXPOW, d*fr*(.9+Math.random()*.25)+.6);
    return [ang, pow];
  }
  /* 컴퓨터 친구: 여러 방향·세기로 미리 굴려 보고 가장 멀리 나아가는 샷을 골라요(사람처럼 조금 빗나가게) */
  function botSim(p, m, ang, pow, tick) {
    const q = { x: p.x, y: p.y, vx: Math.cos(ang) * pow, vy: Math.sin(ang) * pow, done: false, frozen: false, portalCd: 0, qbGot: {}, last: [p.x, p.y] };
    let fell = false, t = tick || 0;
    const cb = { fall(r) { fell = true; r.vx = r.vy = 0; }, sink() {}, qb() {}, chest() {}, sfx() {} };
    for (let k = 0; k < 1100; k++) { t++; step(q, m, { tick: t, ev: null, cb }); if (q.done || fell || (q.vx === 0 && q.vy === 0)) break; }
    if (q.done) return -1e6;
    if (fell) return 1e9;
    const n = nearest(m, q.x, q.y), s = (n.g.s0 + n.t * n.g.len);
    return (m.len - s) + Math.hypot(m.hole[0] - q.x, m.hole[1] - q.y) * .25;
  }
  /* 서버가 한 번에 오래 멈추지 않도록 조금씩 나눠 계산하는 방식 */
  function botPlan(p, m, tick) { const c = []; for (let i = 0; i < 28; i++) for (const pw of [5, 9, 13, 17, 20]) c.push([i / 28 * Math.PI * 2, pw]); return { p: { x: p.x, y: p.y }, m, tick, c, i: 0, best: null, ref: false, skill: p.skill || 1 }; }
  function botPlanStep(st, n) {
    while (n-- > 0) {
      if (st.i >= st.c.length) {
        if (!st.ref) { st.ref = true; st.c = []; st.i = 0; for (let da = -.1; da <= .101; da += .025) for (let dp = -2; dp <= 2.01; dp += 1) st.c.push([st.best.a + da, Math.max(1, Math.min(MAXPOW, st.best.pw + dp))]); continue; }
        const k = st.skill; return [st.best.a + (Math.random() - .5) * 2 * .05 * k, Math.max(1, Math.min(MAXPOW, st.best.pw * (1 + (Math.random() - .5) * .16 * k)))];
      }
      const [a, pw] = st.c[st.i++], sc = botSim(st.p, st.m, a, pw, st.tick); if (!st.best || sc < st.best.sc) st.best = { sc, a, pw };
    }
    return null;
  }
  function botShotSmart(p, m, tick) {
    let best = null;
    for (let i = 0; i < 28; i++) for (const pw of [5, 9, 13, 17, 20]) { const a = i / 28 * Math.PI * 2, sc = botSim(p, m, a, pw, tick); if (!best || sc < best.sc) best = { sc, a, pw }; }
    for (let da = -.1; da <= .101; da += .025) for (let dp = -2; dp <= 2.01; dp += 1) { const a = best.a + da, pw = Math.max(1, Math.min(MAXPOW, best.pw + dp)), sc = botSim(p, m, a, pw, tick); if (sc < best.sc) best = { sc, a, pw }; }
    const k = p.skill || 1;
    return [best.a + (Math.random() - .5) * 2 * .05 * k, Math.max(1, Math.min(MAXPOW, best.pw * (1 + (Math.random() - .5) * .16 * k)))];
  }
  function randomSpot(m) { for (let k = 0; k < 40; k++) { const a = m.at(.15 + Math.random()*.7, (Math.random()-.5)*1.1); if (clearPath([a.x, a.y], [a.x+1, a.y+1], m)) return [a.x, a.y]; } const a = m.at(.5, 0); return [a.x, a.y]; }

  const API = { SC, BALLS, RW, RNAME, drawBall, LINES, UNITS, Q, pickQ, MAPS, EVENTS, golfPts, BR, MAXPOW, W, H, holeR, fricAt, movPos, spinSeg, tailSeg, laneDepth, step, collideBalls, clearPath, botShot, botShotSmart, botPlan, botPlanStep, randomSpot };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.GolfShared = API;
})(typeof self !== 'undefined' ? self : this);
