// Verified conversions of 36 distinct original exercises in the supplied Song textbook.
// The proof manifest is .exam-qa/v5-book-audit/song-provenance.json.
(function () {
  "use strict";
  const questions = [
  {
    "id": "bk-song-2-2",
    "family": "bk-song-ex-2-2",
    "type": "single",
    "points": 2,
    "stem": "物质的量相同的单原子与刚性双原子理想气体，从同一初态分别经历准静态等压膨胀，体积均增大到原来的两倍，温度在室温附近。令外界对两种气体做的功分别为 \\(W_1,W_2\\)，内能增量为 \\(\\Delta U_1,\\Delta U_2\\)。两组比值应为多少？",
    "options": [
      "\\(W_1/W_2=5/3,\\quad \\Delta U_1/\\Delta U_2=5/3\\)",
      "\\(W_1/W_2=1,\\quad \\Delta U_1/\\Delta U_2=3/5\\)",
      "\\(W_1/W_2=1,\\quad \\Delta U_1/\\Delta U_2=5/3\\)",
      "\\(W_1/W_2=3/5,\\quad \\Delta U_1/\\Delta U_2=1\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "同一初态表示两者的初始 \\(p,V,T\\) 相同；等压膨胀到 \\(2V\\) 时，状态方程给出两者末温都为 \\(2T\\)。外界功均为 \\(W=-p(V_f-V_i)=-pV\\)，故功之比为1。室温附近可忽略双原子分子的振动，单原子与刚性双原子的摩尔定容热容分别是 \\(3R/2\\)、\\(5R/2\\)。由 \\(\\Delta U=\\nu C_{V,m}\\Delta T\\) 得内能增量之比为 \\(3/5\\)。膨胀时外界功为负，但两负功之比仍为正。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.2，印刷第71–72页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.2",
      "page": 71,
      "pdfPage": 86
    },
    "conversionNote": "合并原题两处填空为一组比值选择；保留原题的外界功符号定义。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-2-5",
    "family": "bk-song-ex-2-5",
    "type": "single",
    "points": 1,
    "stem": "大气中有一绝热气缸，装有一定量理想气体。用电热丝缓慢加热，活塞无摩擦地缓慢上升。按原题的恒定大气压和固定活塞负载模型，气体的压强、内能分别怎样变化？",
    "options": [
      "压强增大，内能不变",
      "压强不变，内能不变",
      "压强减小，内能减小",
      "压强不变，内能增大"
    ],
    "answer": [
      3
    ],
    "explanation": "活塞缓慢运动时，气体压强始终近似等于大气压加固定活塞重量产生的压强，因此保持不变。活塞上升使 \\(V\\) 增大，而 \\(pV=\\nu RT\\) 中 \\(p,\\nu\\) 不变，所以 \\(T\\) 升高。理想气体的内能只与温度和物质的量有关，故内能增大。绝热缸壁只排除了经缸壁传热，电热丝仍把电能传给气体，不能据“绝热”就认定内能不变。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.5，印刷第72页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.5",
      "page": 72,
      "pdfPage": 87
    },
    "conversionNote": "合并原题两项定性填空；将原题力学平衡所隐含的固定活塞负载写明。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-2-7",
    "family": "bk-song-ex-2-7",
    "type": "single",
    "points": 3,
    "stem": "\\(\\nu\\) mol 的单原子理想气体在 \\(p\\! -\\! V\\) 图上沿直线由 \\(A(V_1,2p_1)\\) 准静态变到 \\(B(2V_1,p_1)\\)。气体在此过程中的净吸热量 \\(Q\\)（吸热为正、放热为负）与所经历的最高温度 \\(T_{\\max}\\) 是哪一组？",
    "options": [
      "\\(Q=\\frac92p_1V_1,\\quad T_{\\max}=\\frac{9p_1V_1}{4\\nu R}\\)",
      "\\(Q=0,\\quad T_{\\max}=\\frac{2p_1V_1}{\\nu R}\\)",
      "\\(Q=\\frac32p_1V_1,\\quad T_{\\max}=\\frac{2p_1V_1}{\\nu R}\\)",
      "\\(Q=\\frac32p_1V_1,\\quad T_{\\max}=\\frac{9p_1V_1}{4\\nu R}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "两端都有 \\(pV=2p_1V_1\\)，故初末温度相同，理想气体 \\(\\Delta U=0\\)。气体对外功等于直线下的梯形面积：\\(W_{\\rm out}=\\tfrac12(2p_1+p_1)(2V_1-V_1)=3p_1V_1/2\\)，由第一定律 \\(Q=\\Delta U+W_{\\rm out}\\) 得吸热量。直线方程为 \\(p=3p_1-p_1V/V_1\\)，所以 \\(T(V)=p_1(3V-V^2/V_1)/(\\nu R)\\)。令导数为零得 \\(V=3V_1/2\\)，代入得 \\(T_{\\max}=9p_1V_1/(4\\nu R)\\)。初末等温不表示中间过程等温。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.7，印刷第72页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.7",
      "page": 72,
      "pdfPage": 87
    },
    "conversionNote": "将原图的两个端点和直线路径完整转写为TeX坐标，合并热量与最高温度两个问题，无需示意图。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-2-9",
    "family": "bk-song-ex-2-9",
    "type": "single",
    "points": 2,
    "stem": "气缸内有 \\(10\\,\\mathrm{mol}\\) 单原子理想气体。压缩时外界对气体做功 \\(209\\,\\mathrm J\\)，气体温度升高 \\(1\\,\\mathrm K\\)。取 \\(R=8.31\\,\\mathrm{J\\,mol^{-1}K^{-1}}\\)。气体向外传递的热量及该过程的摩尔热容 \\(C_m=Q/(\\nu\\Delta T)\\) 各约为多少？其中 \\(Q>0\\) 表示气体吸热。",
    "options": [
      "向外传热 \\(333.65\\,\\mathrm J\\)；\\(C_m=-33.365\\,\\mathrm{J\\,mol^{-1}K^{-1}}\\)",
      "向外传热 \\(209\\,\\mathrm J\\)；\\(C_m=12.465\\,\\mathrm{J\\,mol^{-1}K^{-1}}\\)",
      "向外传热 \\(84.35\\,\\mathrm J\\)；\\(C_m=-8.435\\,\\mathrm{J\\,mol^{-1}K^{-1}}\\)",
      "从外吸热 \\(84.35\\,\\mathrm J\\)；\\(C_m=8.435\\,\\mathrm{J\\,mol^{-1}K^{-1}}\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "单原子气体的内能增量是 \\(\\Delta U=\\nu(3R/2)\\Delta T=124.65\\,\\mathrm J\\)。使用外界功为正的第一定律 \\(\\Delta U=Q+W_{\\rm on}\\)，得 \\(Q=124.65-209=-84.35\\,\\mathrm J\\)，即向外放热84.35 J。该过程的摩尔热容是 \\(C_m=-84.35/(10\\times1)=-8.435\\,\\mathrm{J\\,mol^{-1}K^{-1}}\\)。这是沿指定过程的热容，不是物质的 \\(C_{V,m}=3R/2\\)；升温过程中同时放热并不矛盾，因为还有外界压缩功输入。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.9，印刷第73页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.9",
      "page": 73,
      "pdfPage": 88
    },
    "conversionNote": "合并原题两个数值问题；将1°C温差等价写为1 K，并补充标准常数R。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-2-11",
    "family": "bk-song-ex-2-11",
    "type": "single",
    "points": 2,
    "stem": "一个理想气体系统由状态 \\(a\\) 沿路径 \\(acb\\) 到状态 \\(b\\)，吸热 \\(350\\,\\mathrm J\\)，对外做功 \\(130\\,\\mathrm J\\)。若改沿路径 \\(adb\\) 到达同一状态 \\(b\\)，对外做功为 \\(40\\,\\mathrm J\\)，该路径吸热多少？",
    "options": [
      "\\(180\\,\\mathrm J\\)",
      "\\(350\\,\\mathrm J\\)",
      "\\(440\\,\\mathrm J\\)",
      "\\(260\\,\\mathrm J\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "内能是状态函数，两个路径的 \\(\\Delta U\\) 相同。由第一条路径得 \\(\\Delta U=Q_{acb}-W_{acb}=350-130=220\\,\\mathrm J\\)。第二条路径满足 \\(Q_{adb}=\\Delta U+W_{adb}=220+40=260\\,\\mathrm J\\)。热量和功各自依赖路径，不能把第一条路径的吸热量直接沿用到第二条路径。图中折线的具体几何形状对这道能量计算不是额外条件。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.11，印刷第73页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.11",
      "page": 73,
      "pdfPage": 88
    },
    "conversionNote": "原图路径名保留；仅提取原题给出的两条路径的热量和功，不依赖图形尺寸。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-2-12",
    "family": "bk-song-ex-2-12",
    "type": "single",
    "points": 3,
    "stem": "器壁、活塞都绝热的容器被隔板等分为两部分，一边为 \\(1\\,\\mathrm{mol}\\) 处于标准状态的理想氦气，另一边是真空。记初温为 \\(T_0\\)、初压为 \\(p_0\\)。先打开隔板让气体达到平衡，再准静态可逆绝热压缩回原来氦气所占体积。自由膨胀后的压强和最后的温度各为多少？",
    "options": [
      "\\(p_0/2\\)；\\(T_0\\)",
      "\\(p_0\\)；\\(2T_0\\)",
      "\\(p_0/2^{5/3}\\)；\\(2^{2/3}T_0\\)",
      "\\(p_0/2\\)；\\(2^{2/3}T_0\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "第一步是真空自由膨胀，外界压力为零且绝热，故 \\(Q=W=0\\)，理想氦气内能和温度均不变。体积由 \\(V_0\\) 到 \\(2V_0\\)，所以 \\(p_f=p_0/2\\)。第二步才是准静态可逆绝热过程，可用 \\(TV^{\\gamma-1}=\\text{常量}\\)。氦气为单原子气体，\\(\\gamma=5/3\\)，于是 \\(T_{\\rm final}=T_0(2V_0/V_0)^{2/3}=2^{2/3}T_0\\)。不能把可逆绝热关系套在第一步自由膨胀上。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.12，印刷第73页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.12",
      "page": 73,
      "pdfPage": 88
    },
    "conversionNote": "将原题两个小问各选一个结果，组合成一题；原图的等分、真空与活塞条件完整文字化。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-2-13",
    "family": "bk-song-ex-2-13",
    "type": "single",
    "points": 2,
    "stem": "绝热气缸被一固定导热隔板分为 \\(A,B\\) 两部分，\\(A\\) 有 \\(1\\,\\mathrm{mol}\\) 理想氦气，\\(B\\) 有 \\(1\\,\\mathrm{mol}\\) 刚性双原子理想氮气。用绝热活塞缓慢压缩 \\(A\\)，外界对整个气体系统做功 \\(W>0\\)。忽略隔板热容，且两边始终近似热平衡。两边共同的温升及 \\(B\\) 气体的内能增量为多少？",
    "options": [
      "\\(\\Delta T=2W/(3R),\\quad\\Delta U_B=0\\)",
      "\\(\\Delta T=W/(4R),\\quad\\Delta U_B=5W/8\\)",
      "\\(\\Delta T=W/(5R),\\quad\\Delta U_B=W/2\\)",
      "\\(\\Delta T=W/(4R),\\quad\\Delta U_B=3W/8\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "导热隔板和缓慢压缩使两边温度始终近似相同，因此两边温升相同。整个气体系统不与外界传热，故 \\(W=\\Delta U_A+\\Delta U_B\\)。两边各为1 mol，\\(C_{V,A}=3R/2\\)、\\(C_{V,B}=5R/2\\)，总热容为 \\(4R\\)，因此 \\(\\Delta T=W/(4R)\\)。\\(B\\) 的内能增加 \\((5R/2)\\Delta T=5W/8\\)。\\(B\\) 体积固定、没有边界功，仍可通过导热隔板吸热而升温。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.13，印刷第73页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.13",
      "page": 73,
      "pdfPage": 88
    },
    "conversionNote": "选取共同温升与B内能变化组成一题；文字还原原图气体位置及固定导热隔板。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-2-15",
    "family": "bk-song-ex-2-15",
    "type": "multiple",
    "points": 2,
    "stem": "同种理想气体最初分别装在 \\(A,B\\) 两室，初始温度、体积、压强均相同。\\(A\\) 室体积固定，\\(B\\) 室由可动活塞维持恒压；在所涉及的温区内，摩尔热容视为常量。两边分别缓慢吸收相同热量 \\(Q\\) 后，温升比 \\(\\Delta T_A:\\Delta T_B=7:5\\)。下列结论正确的有哪些？",
    "options": [
      "摩尔定压热容 \\(C_{p,m}=7R/2\\)",
      "\\(B\\) 气体对外做功为 \\(2Q/7\\)",
      "\\(B\\) 气体吸收的热量全部转化为内能",
      "摩尔定容热容 \\(C_{V,m}=5R/2\\)"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "同一初态且同种气体说明两室的物质的量相同。\\(A\\) 等容：\\(Q=\\nu C_{V,m}\\Delta T_A\\)；\\(B\\) 等压：\\(Q=\\nu C_{p,m}\\Delta T_B\\)，所以 \\(C_{p,m}/C_{V,m}=7/5\\)。再用理想气体的迈耶关系 \\(C_{p,m}-C_{V,m}=R\\)，得 \\(C_{V,m}=5R/2\\)、\\(C_{p,m}=7R/2\\)。等压过程中 \\(W_B=\\nu R\\Delta T_B\\)，故 \\(W_B/Q=R/C_{p,m}=2/7\\)，剩余 \\(5Q/7\\) 增加内能。",
    "source": "宋锋、方爱平、刘松芬《热学》第2章习题2.15，印刷第73–74页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 2,
      "exercise": "2.15",
      "page": 73,
      "pdfPage": 88
    },
    "conversionNote": "将原题热容及做功比例两个小问改为多选，全部正确结论均来自同一原题。",
    "topic": "first-law"
  },
  {
    "id": "bk-song-3-1",
    "family": "bk-song-ex-3-1",
    "type": "single",
    "points": 2,
    "stem": "一台卡诺热机在 \\(50^\\circ\\mathrm C\\) 与 \\(250^\\circ\\mathrm C\\) 两个热源间工作，每循环对外做功 \\(1.05\\times10^5\\,\\mathrm J\\)。它每循环从高温热源吸收的热量约为多少？",
    "options": [
      "\\(1.70\\times10^5\\,\\mathrm J\\)",
      "\\(1.31\\times10^5\\,\\mathrm J\\)",
      "\\(2.75\\times10^5\\,\\mathrm J\\)",
      "\\(5.25\\times10^5\\,\\mathrm J\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "必须先换成热力学温度：\\(T_h=523.15\\,\\mathrm K\\)、\\(T_c=323.15\\,\\mathrm K\\)。卡诺效率 \\(\\eta=1-T_c/T_h=200/523.15\\approx0.3823\\)。由 \\(W=\\eta Q_h\\)，得 \\(Q_h=(1.05\\times10^5)/0.3823\\approx2.75\\times10^5\\,\\mathrm J\\)。相应排热约为 \\(1.70\\times10^5\\,\\mathrm J\\)，它不是题目所问的吸热量。用摄氏温度直接求效率会得到错误结果。",
    "source": "宋锋、方爱平、刘松芬《热学》第3章习题3.1，印刷第105页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 3,
      "exercise": "3.1",
      "page": 105,
      "pdfPage": 120
    },
    "conversionNote": "原题问题转换为四项单选；保留原始物理条件与数值。",
    "topic": "second-law"
  },
  {
    "id": "bk-song-3-3",
    "family": "bk-song-ex-3-3",
    "type": "multiple",
    "points": 2,
    "stem": "一个绝热容器总体积为 \\(2V\\)，初始由隔板分为两半：一半为压强 \\(p_0\\)、温度 \\(T_0\\) 的理想气体，另一半是真空。先移去隔板让气体自由膨胀，第二阶段改为与热源热接触，再让气体在温度 \\(T_0\\) 下准静态可逆等温压缩回初始体积 \\(V\\)。下列说法正确的有哪些？",
    "options": [
      "等温压缩时气体向外放热 \\(p_0V\\ln2\\)",
      "自由膨胀与缓慢等温压缩都可逆",
      "自由膨胀时 \\(Q=0\\)、\\(W=0\\)、\\(\\Delta U=0\\)",
      "等温压缩时外界做功 \\(p_0V\\ln2\\)"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "自由膨胀既无热交换也不克服外压，因而内能、温度不变；末态为 \\((p_0/2,2V,T_0)\\)。等温缓慢压缩时 \\(W_{\\rm on}=-\\int_{2V}^{V}(\\nu RT_0/\\widetilde V)\\,\\mathrm d\\widetilde V=\\nu RT_0\\ln2=p_0V\\ln2\\)。等温理想气体 \\(\\Delta U=0\\)，所以输入功全部以热量排出。自由膨胀产生熵 \\(\\Delta S=\\nu R\\ln2>0\\)，是不可逆过程；把气体压回原状态需要外界留下改变，不能因此把第一步当作可逆。",
    "source": "宋锋、方爱平、刘松芬《热学》第3章习题3.3，印刷第106页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 3,
      "exercise": "3.3",
      "page": 106,
      "pdfPage": 121
    },
    "conversionNote": "将原题自由膨胀、压缩及可逆性三个问题合为多选；直接转写装置，无需配图。",
    "topic": "second-law"
  },
  {
    "id": "bk-song-3-4",
    "family": "bk-song-ex-3-4",
    "type": "single",
    "points": 2,
    "stem": "一台可逆制冷机在 \\(75^\\circ\\mathrm C\\) 和 \\(15^\\circ\\mathrm C\\) 两个热源之间工作。以从低温热源吸热为有用效果，其制冷系数约为多少？",
    "options": [
      "\\(0.250\\)",
      "\\(4.80\\)",
      "\\(0.172\\)",
      "\\(5.80\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "制冷系数定义为 \\(\\varepsilon=Q_c/W_{\\rm in}\\)，不同于热机效率。可逆循环有 \\(Q_h/T_h=Q_c/T_c\\)，而能量守恒给出 \\(W_{\\rm in}=Q_h-Q_c\\)。消去热量得 \\(\\varepsilon=T_c/(T_h-T_c)\\)。代入 \\(T_c=288.15\\,\\mathrm K\\)、温差60 K，得 \\(\\varepsilon=4.8025\\)。\\(T_h/(T_h-T_c)\\) 对应供热系数。",
    "source": "宋锋、方爱平、刘松芬《热学》第3章习题3.4，印刷第106页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 3,
      "exercise": "3.4",
      "page": 106,
      "pdfPage": 121
    },
    "conversionNote": "原题问题转换为四项单选；保留原始物理条件与数值。",
    "topic": "second-law"
  },
  {
    "id": "bk-song-3-5",
    "family": "bk-song-ex-3-5",
    "type": "single",
    "points": 2,
    "stem": "热机在 \\(600\\,\\mathrm K\\)、\\(300\\,\\mathrm K\\) 两热源间工作，每循环从高温热源吸热 \\(33400\\,\\mathrm J\\)，向低温热源放热 \\(20900\\,\\mathrm J\\)。若仍从高温热源吸收同样多的热量，它每循环理论上最多能做多少功？实际循环是否可逆？",
    "options": [
      "最多 \\(12500\\,\\mathrm J\\)，实际可逆",
      "最多 \\(16700\\,\\mathrm J\\)，实际不可逆",
      "最多 \\(33400\\,\\mathrm J\\)，实际可逆",
      "最多 \\(20900\\,\\mathrm J\\)，实际不可逆"
    ],
    "answer": [
      1
    ],
    "explanation": "实际外功为 \\(W=33400-20900=12500\\,\\mathrm J\\)，实际效率约为 \\(0.374\\)。同一对热源间的最高效率是卡诺效率 \\(\\eta_C=1-300/600=0.5\\)，因此固定吸热量下 \\(W_{\\max}=0.5\\times33400=16700\\,\\mathrm J\\)。实际效率低于可逆效率，故不可逆。也可计算总热源熵变 \\(20900/300-33400/600=14\\,\\mathrm{J\\,K^{-1}}>0\\)。",
    "source": "宋锋、方爱平、刘松芬《热学》第3章习题3.5，印刷第106页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 3,
      "exercise": "3.5",
      "page": 106,
      "pdfPage": 121
    },
    "conversionNote": "把原题可逆性与最高效率问题等价转换为最大功及可逆性组合判断。",
    "topic": "second-law"
  },
  {
    "id": "bk-song-3-6",
    "family": "bk-song-ex-3-6",
    "type": "multiple",
    "points": 2,
    "stem": "一台循环制冷机每循环从 \\(200\\,\\mathrm K\\) 的低温热源吸热 \\(840\\,\\mathrm J\\)，向 \\(400\\,\\mathrm K\\) 的高温热源排热 \\(2520\\,\\mathrm J\\)。下列结论正确的有哪些？",
    "options": [
      "制冷系数为3，因而该循环可逆",
      "每循环所需外界功为 \\(1680\\,\\mathrm J\\)",
      "工作物质每循环的熵变为0",
      "两个热源每循环的总熵变为 \\(2.10\\,\\mathrm{J\\,K^{-1}}\\)，所以该循环不可逆"
    ],
    "answer": [
      1,
      2,
      3
    ],
    "explanation": "一个循环的内能变化为零，故 \\(W_{\\rm in}=Q_h-Q_c=2520-840=1680\\,\\mathrm J\\)。熵也是状态函数，循环工作物质的熵变为零，这一结论不要求过程可逆。热源总熵变为 \\(\\Delta S_{\\rm res}=2520/400-840/200=2.10\\,\\mathrm{J\\,K^{-1}}>0\\)，因此存在熵产生，循环不可逆。实际制冷系数是 \\(840/1680=0.5\\)，同温限可逆值则为 \\(200/(400-200)=1\\)。",
    "source": "宋锋、方爱平、刘松芬《热学》第3章习题3.6，印刷第106页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 3,
      "exercise": "3.6",
      "page": 106,
      "pdfPage": 121
    },
    "conversionNote": "保留原题给定循环，选取外界功、工作物质及热源熵变等结论转为多选；不另加数值场景。",
    "topic": "second-law"
  },
  {
    "id": "bk-song-3-8",
    "family": "bk-song-ex-3-8",
    "type": "single",
    "points": 3,
    "stem": "一个卡诺热机在 \\(100^\\circ\\mathrm C\\) 和 \\(0^\\circ\\mathrm C\\) 两热源间工作，每循环做功 \\(800\\,\\mathrm J\\)。保持低温热源不变，调高高温热源，使每循环外功变为 \\(1600\\,\\mathrm J\\)，且两个循环位于相同的两条绝热线之间。新的高温热源温度与效率约为多少？",
    "options": [
      "\\(200^\\circ\\mathrm C\\)，\\(42.3\\%\\)",
      "\\(473^\\circ\\mathrm C\\)，\\(63.4\\%\\)",
      "\\(746^\\circ\\mathrm C\\)，\\(73.2\\%\\)",
      "\\(200^\\circ\\mathrm C\\)，\\(50.0\\%\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "可逆绝热线是等熵线，因此相同两条绝热线限定的熵差 \\(\\Delta S\\) 不变。卡诺循环每循环的功为 \\(W=(T_h-T_c)\\Delta S\\)，所以外功加倍意味着两热源的温差由100 K变为200 K。低温仍为 \\(273.15\\,\\mathrm K\\)，故新高温为 \\(473.15\\,\\mathrm K=200^\\circ\\mathrm C\\)。新效率 \\(\\eta=1-273.15/473.15\\approx0.4227\\)。题目固定的是两条绝热线，不是固定高温吸热量。",
    "source": "宋锋、方爱平、刘松芬《热学》第3章习题3.8，印刷第106–107页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 3,
      "exercise": "3.8",
      "page": 106,
      "pdfPage": 121
    },
    "conversionNote": "合并原题新温度与效率两个问题；保留“相同两条绝热线”关键条件。",
    "topic": "second-law"
  },
  {
    "id": "bk-song-3-11",
    "family": "bk-song-ex-3-11",
    "type": "single",
    "points": 2,
    "stem": "\\(1\\,\\mathrm{mol}\\) 理想氧气由状态1：\\(V_1=2.0\\times10^{-2}\\,\\mathrm{m^3},T_1=300\\,\\mathrm K\\)，变为状态3：\\(V_3=4.0\\times10^{-2}\\,\\mathrm{m^3},T_3=300\\,\\mathrm K\\)。原题比较直接等温、先等压后等容、先绝热后等压三条路径。三条路径的气体熵变有什么关系？",
    "options": [
      "均为 \\(R\\ln2\\)",
      "只有绝热加等压路径的总熵变为0",
      "等温路径为0，其余路径不同",
      "均为 \\(\\frac52R\\ln2\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "熵是状态函数，初、末状态相同时，熵变与选用的路径无关。为便于计算，选择可逆等温路径：\\(\\Delta S=\\int\\delta Q_{\\rm rev}/T=\\int_{V_1}^{V_3}(R/V)\\,\\mathrm dV=R\\ln(V_3/V_1)=R\\ln2\\)。另两条复合路径的各段熵变相加必须得到同样结果。气体初末温度相同只说明理想气体内能相同，并不意味着熵变为零；体积也会影响熵。",
    "source": "宋锋、方爱平、刘松芬《热学》第3章习题3.11，印刷第107页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 3,
      "exercise": "3.11",
      "page": 107,
      "pdfPage": 122
    },
    "conversionNote": "以原题三种路径和给定端态构成比较选择题；用文字转写路径，省略不影响熵变的原示意图。",
    "topic": "second-law"
  },
  {
    "id": "bk-song-6-4",
    "family": "bk-song-ex-6-4",
    "type": "single",
    "points": 2,
    "stem": "面积均为 \\(S\\) 的 \\(n\\) 层平板串联组成复合板，第 \\(i\\) 层厚度 \\(L_i\\)、导热系数 \\(k_i\\)。两外表面温度分别为 \\(T_h>T_c\\)。忽略侧漏和接触热阻，达到稳态后，通过复合板的热量迁移率为多少？",
    "options": [
      "\\(\\dot Q=\\dfrac{T_h-T_c}{S\\sum_{i=1}^n L_i/k_i}\\)",
      "\\(\\dot Q=\\dfrac{S(T_h-T_c)}{\\sum_{i=1}^n k_i/L_i}\\)",
      "\\(\\dot Q=S(T_h-T_c)\\sum_{i=1}^n k_i/L_i\\)",
      "\\(\\dot Q=\\dfrac{S(T_h-T_c)}{\\sum_{i=1}^n L_i/k_i}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "稳态时各层没有热量积累，所以穿过各层的 \\(\\dot Q\\) 相同。第 \\(i\\) 层满足 \\(\\Delta T_i=\\dot QL_i/(k_iS)\\)。把各层温降相加：\\(T_h-T_c=\\dot Q\\sum_i L_i/(k_iS)\\)，于是得到所选表达式。串联相加的是热阻 \\(L_i/(k_iS)\\)，不是导热能力 \\(k_iS/L_i\\)；后者直接相加对应并联通道。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.4，印刷第219页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.4",
      "page": 219,
      "pdfPage": 234
    },
    "conversionNote": "保留全部层厚、导热系数及同截面条件，外表面温度重命名为Th、Tc，不改变物理数据。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-5",
    "family": "bk-song-ex-6-5",
    "type": "single",
    "points": 2,
    "stem": "两个长圆筒共轴套在一起，长度均为 \\(L\\)，内外圆筒半径分别为 \\(R_1,R_2\\)。内、外筒保持 \\(T_1>T_2\\)，中间空气的导热系数为 \\(k\\)。按原题的纯导热模型，忽略端部效应，每秒由内筒传到外筒的热量为多少？",
    "options": [
      "\\(\\dot Q=\\dfrac{2\\pi kL(T_1-T_2)}{R_2-R_1}\\)",
      "\\(\\dot Q=2\\pi kL(T_1-T_2)\\ln(R_2/R_1)\\)",
      "\\(\\dot Q=\\dfrac{2\\pi kL(T_1-T_2)}{\\ln(R_2/R_1)}\\)",
      "\\(\\dot Q=\\dfrac{k\\pi R_1^2(T_1-T_2)}{R_2-R_1}\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "半径 \\(r\\) 处的径向导热面积为 \\(2\\pi rL\\)，随半径变化，不能当成固定面积的平板。稳态傅里叶定律为 \\(\\dot Q=-k(2\\pi rL)\\,\\mathrm dT/\\mathrm dr\\)。将两侧分别从 \\(R_1\\) 积到 \\(R_2\\)、从 \\(T_1\\) 积到 \\(T_2\\)，得 \\(\\dot Q\\ln(R_2/R_1)=2\\pi kL(T_1-T_2)\\)。温差为正时热量径向向外传递。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.5，印刷第219页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.5",
      "page": 219,
      "pdfPage": 234
    },
    "conversionNote": "仅转换原题第1小问；保留圆筒几何与纯导热模型，不使用第2小问的氢气实验数据。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-6",
    "family": "bk-song-ex-6-6",
    "type": "single",
    "points": 3,
    "stem": "球形高温容器的半径为 \\(R_1\\)、温度为 \\(T_1\\)，外包一层球形固体隔热层，其外半径为 \\(R_2\\)，外表面温度为 \\(T_2<T_1\\)。稳态时每秒通过隔热层的热量为 \\(\\dot Q\\)。隔热层的导热系数为多少？",
    "options": [
      "\\(k=\\dfrac{\\dot Q(R_2-R_1)}{4\\pi(T_1-T_2)}\\)",
      "\\(k=\\dfrac{4\\pi\\dot Q(T_1-T_2)}{1/R_1-1/R_2}\\)",
      "\\(k=\\dfrac{\\dot Q\\ln(R_2/R_1)}{2\\pi(T_1-T_2)}\\)",
      "\\(k=\\dfrac{\\dot Q(1/R_1-1/R_2)}{4\\pi(T_1-T_2)}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "球面上的导热面积为 \\(4\\pi r^2\\)。在导热系数近似恒定时，\\(\\dot Q=-4\\pi kr^2\\,\\mathrm dT/\\mathrm dr\\)。积分得 \\(T_1-T_2=\\dot Q(1/R_1-1/R_2)/(4\\pi k)\\)，再解出 \\(k\\) 即得答案。球壳热阻为 \\((1/R_1-1/R_2)/(4\\pi k)\\)，其中半径倒数之差为正；圆筒才出现对数。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.6，印刷第219页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.6",
      "page": 219,
      "pdfPage": 234
    },
    "conversionNote": "仅转换原题第1小问，将“单位时间热量Q”写为热流率Q点以免与总热量混淆。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-7",
    "family": "bk-song-ex-6-7",
    "type": "multiple",
    "points": 2,
    "stem": "均匀非金属环形圆柱的内半径为 \\(r_1\\)、外半径为 \\(r_2\\)、长度为 \\(l_0\\)。内外圆柱面分别保持 \\(100^\\circ\\mathrm C\\)、\\(0^\\circ\\mathrm C\\)。按恒定导热系数、忽略端部传热的模型，下列说法正确的有哪些？",
    "options": [
      "稳态摄氏温度为 \\(t(r)=100\\,\\ln(r_2/r)/\\ln(r_2/r_1)\\)",
      "稳态温度必定随半径r线性下降",
      "若导热系数为 \\(k\\)，径向热流率为 \\(200\\pi kl_0/\\ln(r_2/r_1)\\)",
      "半径越小处，温度梯度的绝对值越大"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "稳态径向热流穿过面积 \\(2\\pi rl_0\\)，故温度梯度正比于 \\(1/r\\)，积分后温度是 \\(\\ln r\\) 的一次函数。代入两个边界条件得到所列 \\(t(r)\\)，以及 \\(\\dot Q=2\\pi kl_0(100-0)/\\ln(r_2/r_1)\\)。由 \\(\\mathrm dt/\\mathrm dr=-100/[r\\ln(r_2/r_1)]\\) 可见，内侧半径较小处温度梯度的绝对值较大。因为同样的总热流要穿过内侧较小的面积，内侧需要更大的温度梯度；不能把径向圆柱导热的温度分布当作平板的线性分布。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.7，印刷第220页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.7",
      "page": 220,
      "pdfPage": 235
    },
    "conversionNote": "仅将原题第1小问的温度分布、热损失率及其梯度含义转为多选；保留原图圆柱几何条件，并明示忽略端部的理想导热模型。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-9",
    "family": "bk-song-ex-6-9",
    "type": "single",
    "points": 3,
    "stem": "室温 \\(20^\\circ\\mathrm C\\) 时，鱼缸用 \\(100\\,\\mathrm W\\) 电热器可维持 \\(25^\\circ\\mathrm C\\)。鱼缸与房间的换热功率正比于温差。现在要维持鱼缸 \\(12^\\circ\\mathrm C\\)，在缸内置入铜管，通入 \\(8^\\circ\\mathrm C\\) 自来水，且出水与缸水达到热平衡。取水的比热容 \\(4200\\,\\mathrm{J\\,kg^{-1}K^{-1}}\\)，最小用水质量流率约为多少？",
    "options": [
      "\\(3.81\\times10^{-2}\\,\\mathrm{kg\\,s^{-1}}\\)",
      "\\(9.52\\times10^{-3}\\,\\mathrm{kg\\,s^{-1}}\\)",
      "\\(5.95\\times10^{-3}\\,\\mathrm{kg\\,s^{-1}}\\)",
      "\\(4.76\\times10^{-3}\\,\\mathrm{kg\\,s^{-1}}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "由原来的恒温条件，鱼缸对环境的换热系数为 \\(G=100/(25-20)=20\\,\\mathrm{W\\,K^{-1}}\\)。在12°C时，房间反而向鱼缸输入热量，功率为 \\(G(20-12)=160\\,\\mathrm W\\)。8°C冷水在缸内被加热至12°C，每千克吸热 \\(c(12-8)=16800\\,\\mathrm{J\\,kg^{-1}}\\)。所以最小流率 \\(K=160/16800=9.52\\times10^{-3}\\,\\mathrm{kg\\,s^{-1}}\\)。关键是用第一次维持温度的数据标定环境换热，再作第二次能量平衡。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.9，印刷第220页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.9",
      "page": 220,
      "pdfPage": 235
    },
    "conversionNote": "转换原题第一个目标温度12°C的问题；不另做16°C目标的数值变式。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-12",
    "family": "bk-song-ex-6-12",
    "type": "single",
    "points": 2,
    "stem": "房屋墙体由水泥、砖、保温材料三层平行板构成，厚度依次为 \\(2\\,\\mathrm{cm}\\)、\\(23\\,\\mathrm{cm}\\)、\\(1\\,\\mathrm{cm}\\)，导热系数依次为 \\(0.29\\)、\\(2.5\\)、\\(0.17\\,\\mathrm{W\\,m^{-1}K^{-1}}\\)。室内20°C、室外−5°C。按原题只计算墙体热阻的稳态模型，每分钟通过每平方米的热量约为多少？",
    "options": [
      "\\(6.82\\times10^3\\,\\mathrm J\\)",
      "\\(2.73\\times10^2\\,\\mathrm J\\)",
      "\\(1.14\\times10^2\\,\\mathrm J\\)",
      "\\(6.82\\times10^4\\,\\mathrm J\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "先把厘米换成米。单位面积的串联热阻为 \\(R_A=0.02/0.29+0.23/2.5+0.01/0.17\\approx0.21979\\,\\mathrm{m^2K\\,W^{-1}}\\)。热流密度为 \\(j_Q=[20-(-5)]/R_A\\approx113.75\\,\\mathrm{W\\,m^{-2}}\\)。题目问一分钟的热量，故 \\(Q/S=j_Q\\times60\\approx6.82\\times10^3\\,\\mathrm{J\\,m^{-2}}\\)。113.75是每秒的热量，不能遗漏60 s。实际空气侧换热还会增加热阻，本题按教材给定的简化模型计算。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.12，印刷第221页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.12",
      "page": 221,
      "pdfPage": 236
    },
    "conversionNote": "将原图三层墙的材料次序、厚度、导热系数全部文字转写；明确原题不含空气侧对流热阻的简化。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-13",
    "family": "bk-song-ex-6-13",
    "type": "single",
    "points": 3,
    "stem": "一根长 \\(10\\,\\mathrm{cm}\\)、截面积 \\(5\\,\\mathrm{cm^2}\\) 的直铜棒，上端接1 atm下沸腾的水，下端接正在熔化的冰。导热系数为 \\(90\\,\\mathrm{cal\\,K^{-1}m^{-1}s^{-1}}\\)，\\(1\\,\\mathrm{cal}=4.18\\,\\mathrm J\\)。忽略侧漏，将热水、铜棒和冰合看成孤立系统。稳态传热时体系的熵增率约为多少？",
    "options": [
      "\\(0\\,\\mathrm{J\\,K^{-1}s^{-1}}\\)",
      "\\(0.185\\,\\mathrm{J\\,K^{-1}s^{-1}}\\)",
      "\\(-0.185\\,\\mathrm{J\\,K^{-1}s^{-1}}\\)",
      "\\(188\\,\\mathrm{J\\,K^{-1}s^{-1}}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "铜棒导热系数换算为 \\(k=90\\times4.18=376.2\\,\\mathrm{W\\,m^{-1}K^{-1}}\\)，面积 \\(A=5\\times10^{-4}\\,\\mathrm{m^2}\\)、长度 \\(l=0.10\\,\\mathrm m\\)。热流率 \\(\\dot Q=kA(100-0)/l=188.1\\,\\mathrm W\\)。稳态时铜棒自身熵不再随时间变化，热端失熵 \\(\\dot Q/373.15\\)，冷端得熵 \\(\\dot Q/273.15\\)，故 \\(\\dot S=188.1(1/273.15-1/373.15)\\approx0.185\\,\\mathrm{J\\,K^{-1}s^{-1}}\\)。有限温差传热不可逆，热流相等并不意味着总熵变为零。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.13，印刷第221页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.13",
      "page": 221,
      "pdfPage": 236
    },
    "conversionNote": "仅取原题第1小问，不引入冰熔化率所需的额外潜热数据。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-15",
    "family": "bk-song-ex-6-15",
    "type": "single",
    "points": 3,
    "stem": "室外气温为 \\(-20^\\circ\\mathrm C\\)，池塘已有 \\(1\\,\\mathrm{cm}\\) 厚的冰。冰的导热系数 \\(k=2.092\\,\\mathrm{W\\,m^{-1}K^{-1}}\\)，结冰潜热 \\(L=3.349\\times10^5\\,\\mathrm{J\\,kg^{-1}}\\)，冰密度 \\(\\rho=10^3\\,\\mathrm{kg\\,m^{-3}}\\)。冰面温度保持等于气温，冰水界面为0°C，忽略空气侧热阻和冰层显热。按准稳态导热模型，初始增厚速率和厚度增至2 cm所需时间约为多少？",
    "options": [
      "\\(2.50\\times10^{-5}\\,\\mathrm{m\\,s^{-1}}\\)；\\(10.0\\,\\mathrm{min}\\)",
      "\\(1.25\\times10^{-3}\\,\\mathrm{m\\,s^{-1}}\\)；\\(0.200\\,\\mathrm{min}\\)",
      "\\(1.25\\times10^{-5}\\,\\mathrm{m\\,s^{-1}}\\)；\\(13.3\\,\\mathrm{min}\\)",
      "\\(1.25\\times10^{-5}\\,\\mathrm{m\\,s^{-1}}\\)；\\(20.0\\,\\mathrm{min}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "水冰界面近似0°C，冰面取−20°C。单位面积导热率为 \\(k\\Delta T/h\\)，结冰释放潜热的速率为 \\(\\rho L\\,\\mathrm dh/\\mathrm dt\\)。两者相等，得 \\(\\mathrm dh/\\mathrm dt=k\\Delta T/(\\rho Lh)\\)。在 \\(h_0=0.01\\,\\mathrm m\\) 时为 \\(1.25\\times10^{-5}\\,\\mathrm{m\\,s^{-1}}\\)。积分得 \\(t=\\rho L(h_1^2-h_0^2)/(2k\\Delta T)\\)，代入 \\(h_1=0.02\\,\\mathrm m\\) 得 \\(t\\approx1201\\,\\mathrm s=20.0\\,\\mathrm{min}\\)。随冰层变厚热阻增大，不能一直沿用初始增厚速率。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.15，印刷第221页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.15",
      "page": 221,
      "pdfPage": 236
    },
    "conversionNote": "合并原题两小问；明示同节结冰导热近似（准稳态、冰层显热可忽略），保留全部原始数据。",
    "topic": "transport"
  },
  {
    "id": "bk-song-6-17",
    "family": "bk-song-ex-6-17",
    "type": "single",
    "points": 3,
    "stem": "隔板把容器分成两部分，两边是同温 \\(T\\)、同摩尔质量 \\(M\\) 的同种理想气体，压强分别为 \\(p_1>p_2\\)。隔板上有面积 \\(A\\) 的小孔，小孔线度远小于分子平均自由程。每秒从高压侧向低压侧净通过的气体质量为多少？",
    "options": [
      "\\(\\dot m=\\dfrac{A(p_1-p_2)M}{RT}\\)",
      "\\(\\dot m=A(p_1-p_2)\\sqrt{\\dfrac{M}{2\\pi RT}}\\)",
      "\\(\\dot m=A(p_1-p_2)\\sqrt{\\dfrac{1}{2\\pi MRT}}\\)",
      "\\(\\dot m=A(p_1+p_2)\\sqrt{\\dfrac{M}{2\\pi RT}}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "孔远小于平均自由程，适用分子逸流，不能套连续介质的管流公式。任一侧单位面积单向粒子通量为 \\(J=n\\bar v/4\\)，因此净质量流率为 \\(A m_0(n_1-n_2)\\bar v/4\\)。由 \\(n_1-n_2=(p_1-p_2)/(k_{\\rm B}T)\\)、\\(m_0=M/N_A\\)、\\(\\bar v=\\sqrt{8RT/(\\pi M)}\\) 化简得答案。两侧都有穿孔分子，净流必须相减；\\(M\\) 应用 \\(\\mathrm{kg\\,mol^{-1}}\\)。",
    "source": "宋锋、方爱平、刘松芬《热学》第6章习题6.17，印刷第221页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 6,
      "exercise": "6.17",
      "page": 221,
      "pdfPage": 236
    },
    "conversionNote": "将原题求解题转为质量流率公式单选；省略可由理想气体关系消去的n1,n2，不改原始物理条件。",
    "topic": "transport"
  },
  {
    "id": "bk-song-7-5",
    "family": "bk-song-ex-7-5",
    "type": "single",
    "points": 2,
    "stem": "用空气吹成一个半径 \\(r=2.5\\times10^{-3}\\,\\mathrm m\\) 的肥皂泡。大气压 \\(p_0=1.0\\times10^5\\,\\mathrm{Pa}\\)，肥皂液表面张力 \\(\\gamma_s=0.045\\,\\mathrm{N\\,m^{-1}}\\)，整个过程温度不变。按准静态吹泡、从可忽略大小开始的模型，吹入气体对外做的总边界功（包括排开大气与增大双表面积）约为多少？",
    "options": [
      "\\(1.31\\times10^{-2}\\,\\mathrm J\\)",
      "\\(6.55\\,\\mathrm J\\)",
      "\\(6.55\\times10^{-3}\\,\\mathrm J\\)",
      "\\(7.07\\times10^{-6}\\,\\mathrm J\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "肥皂泡有两个气液界面，内外压差为 \\(4\\gamma_s/r\\)。吹入气体的机械功 \\(W=\\int_0^r[p_0+4\\gamma_s/\\widetilde r]4\\pi\\widetilde r^2\\,\\mathrm d\\widetilde r\\)，得到 \\(W=4\\pi p_0r^3/3+8\\pi\\gamma_sr^2\\)。第一项 \\(6.545\\times10^{-3}\\,\\mathrm J\\) 是排开大气的功，第二项 \\(7.07\\times10^{-6}\\,\\mathrm J\\) 是增加两个界面的等温表面功，总计 \\(6.55\\times10^{-3}\\,\\mathrm J\\)。若仅计算表面能增加，会漏掉题中给出的大气压所对应的体积功。",
    "source": "宋锋、方爱平、刘松芬《热学》第7章习题7.5，印刷第257页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 7,
      "exercise": "7.5",
      "page": 257,
      "pdfPage": 272
    },
    "conversionNote": "原始半径、压强、表面张力保留；明确按教材准静态吹泡计算总机械功，包含排开大气与双界面表面功。",
    "topic": "interfaces"
  },
  {
    "id": "bk-song-7-8",
    "family": "bk-song-ex-7-8",
    "type": "single",
    "points": 2,
    "stem": "质量 \\(m=0.5\\,\\mathrm g\\)、厚度 \\(d=2.3\\times10^{-4}\\,\\mathrm m\\)、长度 \\(l=3.977\\times10^{-2}\\,\\mathrm m\\) 的薄钢片浸入液体，再缓慢上提至钢片底部与平液面等高。平衡时需竖直向上外力 \\(F=1.07\\times10^{-2}\\,\\mathrm N\\)，接触角为0°。取 \\(g=9.8\\,\\mathrm{m\\,s^{-2}}\\)，液体的表面张力约为多少？",
    "options": [
      "\\(0.0363\\,\\mathrm{N\\,m^{-1}}\\)",
      "\\(0.145\\,\\mathrm{N\\,m^{-1}}\\)",
      "\\(0.0725\\,\\mathrm{N\\,m^{-1}}\\)",
      "\\(0.1338\\,\\mathrm{N\\,m^{-1}}\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "钢片刚离开液体主体，题设位置下可忽略浸没体积的浮力。完全润湿时表面张力沿钢片接触线向下，接触线总长度为 \\(2(l+d)=0.0800\\,\\mathrm m\\)。力平衡为 \\(F=mg+2(l+d)\\gamma_s\\)，所以 \\(\\gamma_s=[0.0107-0.0005\\times9.8]/0.0800=0.0725\\,\\mathrm{N\\,m^{-1}}\\)。不能忘记钢片自身重量，也不能把周长仅取为单面长度。",
    "source": "宋锋、方爱平、刘松芬《热学》第7章习题7.8，印刷第257–258页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 7,
      "exercise": "7.8",
      "page": 257,
      "pdfPage": 272
    },
    "conversionNote": "将跨页原题和示意图的几何、受力条件完整文字化；补充标准重力加速度。",
    "topic": "interfaces"
  },
  {
    "id": "bk-song-7-9",
    "family": "bk-song-ex-7-9",
    "type": "single",
    "points": 2,
    "stem": "两块竖直、平行玻璃板的下部浸入水中，板间距 \\(d=5\\times10^{-4}\\,\\mathrm m\\)。水的表面张力 \\(\\gamma_s=0.073\\,\\mathrm{N\\,m^{-1}}\\)，接触角0°。取 \\(\\rho=1.0\\times10^3\\,\\mathrm{kg\\,m^{-3}}\\)、\\(g=9.8\\,\\mathrm{m\\,s^{-2}}\\)，忽略边缘效应，板间水面上升高度约为多少？",
    "options": [
      "\\(5.96\\,\\mathrm{cm}\\)",
      "\\(1.49\\,\\mathrm{cm}\\)",
      "\\(29.8\\,\\mathrm{cm}\\)",
      "\\(2.98\\,\\mathrm{cm}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "取板沿水平方向宽度为 \\(b\\) 的液柱。两板上的竖直表面张力合计 \\(2b\\gamma_s\\cos\\theta\\)，液柱重量为 \\(\\rho gbdh\\)。平衡得到 \\(h=2\\gamma_s\\cos\\theta/(\\rho gd)\\)。代入0°接触角与题设数据，\\(h=0.146/(1000\\times9.8\\times5\\times10^{-4})=0.0298\\,\\mathrm m\\)。这是平行板，不能把板间距直接当成圆毛细管半径。",
    "source": "宋锋、方爱平、刘松芬《热学》第7章习题7.9，印刷第258页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 7,
      "exercise": "7.9",
      "page": 258,
      "pdfPage": 273
    },
    "conversionNote": "完整保留原题板间距、表面张力、接触角；只补充水的常用密度与重力加速度。",
    "topic": "interfaces"
  },
  {
    "id": "bk-song-7-10",
    "family": "bk-song-ex-7-10",
    "type": "single",
    "points": 3,
    "stem": "少量水银夹在两块水平玻璃板间。欲使薄水银层厚度 \\(d=1.0\\times10^{-4}\\,\\mathrm m\\)，且每块玻璃与水银接触面积均为 \\(S=4.0\\times10^{-3}\\,\\mathrm{m^2}\\)，已知表面张力 \\(\\gamma_s=0.45\\,\\mathrm{N\\,m^{-1}}\\)、接触角 \\(\\theta=135^\\circ\\)、水银密度 \\(\\rho=13.6\\times10^3\\,\\mathrm{kg\\,m^{-3}}\\)。按薄层近似忽略水银层的静水压差，取 \\(g=9.8\\,\\mathrm{m\\,s^{-2}}\\)，上板所需总负荷质量（包括板自身）约为多少？",
    "options": [
      "\\(25.5\\,\\mathrm{kg}\\)",
      "\\(3.67\\,\\mathrm{kg}\\)",
      "\\(2.60\\,\\mathrm{kg}\\)",
      "\\(1.30\\,\\mathrm{kg}\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "薄层边缘弯月面主要曲率由板间距决定，水银内部相对大气的超压为 \\(\\Delta p=-2\\gamma_s\\cos\\theta/d\\)。接触角135°的余弦为负，所以 \\(\\Delta p>0\\)。上板平衡要求 \\(mg=\\Delta pS\\)，于是 \\(m=-2\\times0.45\\times\\cos135^\\circ\\times0.004/(10^{-4}\\times9.8)\\approx2.60\\,\\mathrm{kg}\\)。水银密度在忽略极薄层静水压差的主阶近似下不进入答案；25.5约为所需力的牛顿数，而不是质量的千克数。",
    "source": "宋锋、方爱平、刘松芬《热学》第7章习题7.10，印刷第258页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 7,
      "exercise": "7.10",
      "page": 258,
      "pdfPage": 273
    },
    "conversionNote": "保留原题厚度、面积、表面张力、接触角及总负荷定义；按原题“厚度很薄”保留主阶近似，密度为不参与该近似结果的原题冗余数据。",
    "topic": "interfaces"
  },
  {
    "id": "bk-song-7-14",
    "family": "bk-song-ex-7-14",
    "type": "single",
    "points": 2,
    "stem": "一根内直径 \\(d=0.5\\,\\mathrm{mm}\\) 的毛细管插入酒精中，酒精的表面张力 \\(\\gamma_s=0.0229\\,\\mathrm{N\\,m^{-1}}\\)。忽略弯月面体积，取 \\(g=9.8\\,\\mathrm{m\\,s^{-2}}\\)。管内靠毛细作用上升的酒精质量与接触角的关系，以及其最大质量分别是什么？",
    "options": [
      "\\(m=\\pi d\\gamma_s\\sin\\theta/g\\)；最大约 \\(3.67\\,\\mathrm{mg}\\)",
      "\\(m=\\pi d\\gamma_s\\cos\\theta/g\\)；最大约 \\(3.67\\,\\mathrm{mg}\\)",
      "\\(m=\\pi d\\gamma_s/(g\\cos\\theta)\\)；完全润湿时质量无限大",
      "\\(m=2\\pi d\\gamma_s\\cos\\theta/g\\)；最大约 \\(7.34\\,\\mathrm{mg}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "管壁接触线的周长为 \\(\\pi d\\)，表面张力向上的分量为 \\(\\pi d\\gamma_s\\cos\\theta\\)，与上升液柱重量 \\(mg\\) 平衡。故 \\(m=\\pi d\\gamma_s\\cos\\theta/g\\)。对能发生上升的润湿情形，\\(0\\le\\cos\\theta\\le1\\)，完全润湿 \\(\\theta=0\\) 时质量最大，为 \\(\\pi(5\\times10^{-4})\\times0.0229/9.8=3.67\\times10^{-6}\\,\\mathrm{kg}=3.67\\,\\mathrm{mg}\\)。这里d是直径，不是半径；密度在计算质量时消去。",
    "source": "宋锋、方爱平、刘松芬《热学》第7章习题7.14，印刷第259页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 7,
      "exercise": "7.14",
      "page": 259,
      "pdfPage": 274
    },
    "conversionNote": "合并原题两个小问；保留直径与表面张力，不引入酒精密度。",
    "topic": "interfaces"
  },
  {
    "id": "bk-song-7-16",
    "family": "bk-song-ex-7-16",
    "type": "single",
    "points": 2,
    "stem": "半径分别为 \\(r_1=5\\times10^{-5}\\,\\mathrm m\\)、\\(r_2=2\\times10^{-4}\\,\\mathrm m\\) 的两根玻璃毛细管插在同一水槽中，水温由10°C升至50°C。水的表面张力随摄氏温度变化为 \\(\\gamma_s=(75.68-0.14t)\\times10^{-3}\\,\\mathrm{N\\,m^{-1}}\\)。按完全润湿、密度变化可忽略的模型，两管水面高度差的末值约为初值的多少倍？",
    "options": [
      "\\(1.000\\) 倍",
      "\\(0.200\\) 倍",
      "\\(1.081\\) 倍",
      "\\(0.925\\) 倍"
    ],
    "answer": [
      3
    ],
    "explanation": "对完全润湿的圆管，\\(h_i=2\\gamma_s/(\\rho gr_i)\\)，故高度差 \\(\\Delta h=2\\gamma_s(1/r_1-1/r_2)/(\\rho g)\\)。半径、密度、重力加速度均近似不变，末初高度差之比就是末初表面张力之比：\\(\\Delta h_{50}/\\Delta h_{10}=(75.68-0.14\\times50)/(75.68-0.14\\times10)=68.68/74.28\\approx0.9246\\)。所以高度差减小约7.54%，不能因两管同时升温就认为差值不变。",
    "source": "宋锋、方爱平、刘松芬《热学》第7章习题7.16，印刷第259页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 7,
      "exercise": "7.16",
      "page": 259,
      "pdfPage": 274
    },
    "conversionNote": "把原题要求的高度差变化改问末初比值，保留两管半径与完整表面张力温度关系；不改数据另作变式。",
    "topic": "interfaces"
  },
  {
    "id": "bk-song-8-1",
    "family": "bk-song-ex-8-1",
    "type": "single",
    "points": 2,
    "stem": "在大气压 \\(p_0=1.013\\times10^5\\,\\mathrm{Pa}\\) 下，\\(4.0\\times10^{-3}\\,\\mathrm{kg}\\) 酒精沸腾汽化。已知酒精蒸气的比体积 \\(v_g=0.607\\,\\mathrm{m^3\\,kg^{-1}}\\)，汽化热 \\(L=8.63\\times10^5\\,\\mathrm{J\\,kg^{-1}}\\)，液体比体积可忽略。酒精的内能增加量约为多少？",
    "options": [
      "\\(3.70\\times10^3\\,\\mathrm J\\)",
      "\\(3.21\\times10^3\\,\\mathrm J\\)",
      "\\(3.45\\times10^3\\,\\mathrm J\\)",
      "\\(2.46\\times10^2\\,\\mathrm J\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "定压汽化吸热 \\(Q=mL=0.004\\times8.63\\times10^5=3452\\,\\mathrm J\\)。体积增加近似为 \\(\\Delta V=mv_g=0.002428\\,\\mathrm{m^3}\\)，对大气做功 \\(W=p_0\\Delta V\\approx245.96\\,\\mathrm J\\)。第一定律给出 \\(\\Delta U=Q-W\\approx3206\\,\\mathrm J\\)。定压汽化热对应焓增加，不是全部用来增加内能；蒸气所占体积变大还要克服外压做功。",
    "source": "宋锋、方爱平、刘松芬《热学》第8章习题8.1，印刷第290页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 8,
      "exercise": "8.1",
      "page": 290,
      "pdfPage": 305
    },
    "conversionNote": "原题问题转换为四项单选；保留原始物理条件与数值。",
    "topic": "phases"
  },
  {
    "id": "bk-song-8-2",
    "family": "bk-song-ex-8-2",
    "type": "single",
    "points": 2,
    "stem": "在 \\(0.101\\,\\mathrm{MPa}\\)、100°C下，水的汽化潜热为 \\(2.26\\times10^6\\,\\mathrm{J\\,kg^{-1}}\\)，水蒸气比体积为 \\(1.650\\,\\mathrm{m^3\\,kg^{-1}}\\)。忽略液态水体积，1 kg水在正常沸点汽化时的焓增加量与内能增加量约为多少？",
    "options": [
      "\\(\\Delta H=2.26\\times10^6\\,\\mathrm J\\)，\\(\\Delta U=2.43\\times10^6\\,\\mathrm J\\)",
      "\\(\\Delta H=\\Delta U=2.26\\times10^6\\,\\mathrm J\\)",
      "\\(\\Delta H=2.26\\times10^6\\,\\mathrm J\\)，\\(\\Delta U=2.09\\times10^6\\,\\mathrm J\\)",
      "\\(\\Delta H=2.09\\times10^6\\,\\mathrm J\\)，\\(\\Delta U=2.26\\times10^6\\,\\mathrm J\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "定压且仅有体积功时，汽化吸热等于焓变，故 \\(\\Delta H=mL=2.26\\times10^6\\,\\mathrm J\\)。焓定义 \\(H=U+pV\\)，本题压强不变，所以 \\(\\Delta U=\\Delta H-p\\Delta V\\)。体积功近似为 \\(0.101\\times10^6\\times1.650=1.6665\\times10^5\\,\\mathrm J\\)，于是 \\(\\Delta U=2.09335\\times10^6\\,\\mathrm J\\)。不能把0.101 MPa误当作0.101 Pa，也不能把汽化潜热与内能变化直接画等号。",
    "source": "宋锋、方爱平、刘松芬《热学》第8章习题8.2，印刷第290页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 8,
      "exercise": "8.2",
      "page": 290,
      "pdfPage": 305
    },
    "conversionNote": "仅选择原题第2小问中的焓与内能两个量；明确液体体积可忽略的常用近似。",
    "topic": "phases"
  },
  {
    "id": "bk-song-8-3",
    "family": "bk-song-ex-8-3",
    "type": "single",
    "points": 3,
    "stem": "密闭容器中盛有未装满的水，达到液汽平衡。14°C时水的饱和蒸气压为 \\(12.0\\,\\mathrm{mmHg}\\)。假定蒸气分子碰到水面都凝结，100°C时饱和蒸气压取 \\(760\\,\\mathrm{mmHg}\\)。100°C与14°C时，单位时间、单位水面面积上由蒸气变成水的分子数之比约为多少？",
    "options": [
      "\\(72.2\\)",
      "\\(0.0180\\)",
      "\\(63.3\\)",
      "\\(55.6\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "平衡时仍存在蒸发和凝结；“平衡”只表示两者平均速率相等。凝结分子通量等于撞向水面的分子通量 \\(J=n\\bar v/4\\)。用 \\(n=p_s/(k_{\\rm B}T)\\)、\\(\\bar v\\propto\\sqrt T\\) 得 \\(J\\propto p_s/\\sqrt T\\)。故所求比为 \\((760/12.0)\\sqrt{(273.15+14)/(273.15+100)}\\approx55.6\\)。这里只取压强比63.3会漏掉热运动速率和数密度对温度的共同影响。",
    "source": "宋锋、方爱平、刘松芬《热学》第8章习题8.3，印刷第290页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 8,
      "exercise": "8.3",
      "page": 290,
      "pdfPage": 305
    },
    "conversionNote": "保留原题14°C和12.0mmHg；为免查表，写明100°C标准饱和蒸气压760mmHg。",
    "topic": "phases"
  },
  {
    "id": "bk-song-8-5",
    "family": "bk-song-ex-8-5",
    "type": "single",
    "points": 3,
    "stem": "湿空气的密度为 \\(1.140\\,\\mathrm{kg\\,m^{-3}}\\)，总压强 \\(100\\,\\mathrm{kPa}\\)，温度30°C。干空气和水的摩尔质量分别为 \\(29\\,\\mathrm{g\\,mol^{-1}}\\)、\\(18\\,\\mathrm{g\\,mol^{-1}}\\)，\\(R=8.31\\,\\mathrm{J\\,mol^{-1}K^{-1}}\\)。把它们视为理想气体，水蒸气分压与干空气分压之比约为多少？",
    "options": [
      "\\(0.974\\)",
      "\\(0.6207\\)",
      "\\(0.256\\)",
      "\\(0.0263\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "记水蒸气分压为 \\(p_w\\)，干空气分压为 \\(p_a=p-p_w\\)。混合气体密度满足 \\(\\rho=[M_ap_a+M_wp_w]/(RT)\\)，所以 \\(p_w=(M_ap-\\rho RT)/(M_a-M_w)\\)。代入 \\(M_a=0.029\\)、\\(M_w=0.018\\,\\mathrm{kg\\,mol^{-1}}\\)、\\(T=303.15\\,\\mathrm K\\)，得 \\(p_w\\approx2.56\\,\\mathrm{kPa}\\)，\\(p_a\\approx97.44\\,\\mathrm{kPa}\\)，二者之比约0.0263。题目要分压之比，不是相对湿度；后者还需要同温饱和蒸气压。",
    "source": "宋锋、方爱平、刘松芬《热学》第8章习题8.5，印刷第290页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 8,
      "exercise": "8.5",
      "page": 290,
      "pdfPage": 305
    },
    "conversionNote": "原题问题转换为四项单选；保留原始物理条件与数值。",
    "topic": "phases"
  },
  {
    "id": "bk-song-8-10",
    "family": "bk-song-ex-8-10",
    "type": "single",
    "points": 3,
    "stem": "一容器内空气最初为−23°C、1 atm，放入小冰块后立即密封。加热到227°C时，总压强为3 atm。随后冷却到100°C，求此时的相对湿度。按原题理想气体及容积不变模型，忽略初始低温水蒸气，100°C的饱和蒸气压为1 atm。结果约为多少？",
    "options": [
      "\\(75\\%\\)",
      "\\(33\\%\\)",
      "\\(50\\%\\)",
      "\\(100\\%\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "空气物质的量不变，故在 \\(T_1=500.15\\,\\mathrm K\\) 时的干空气分压为 \\(p_{a1}=1\\times500.15/250.15\\approx2.00\\,\\mathrm{atm}\\)。于是蒸气分压 \\(p_{w1}=3-p_{a1}\\approx1.00\\,\\mathrm{atm}\\)。若冷却中蒸气全部保持气态，则100°C时 \\(p_{w2}=p_{w1}(373.15/500.15)\\approx0.7465\\,\\mathrm{atm}\\)，小于1 atm饱和压，因此确实不会析出液水。相对湿度 \\(\\varphi=p_{w2}/p_s\\approx74.65\\%\\)，约为75%。不可用总压强去除以饱和蒸气压。",
    "source": "宋锋、方爱平、刘松芬《热学》第8章习题8.10，印刷第293页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 8,
      "exercise": "8.10",
      "page": 293,
      "pdfPage": 308
    },
    "conversionNote": "原始温度与压强全保留；明示教材默认的刚性容器、初始蒸气忽略及理想气体模型。",
    "topic": "phases"
  },
  {
    "id": "bk-song-8-12",
    "family": "bk-song-ex-8-12",
    "type": "single",
    "points": 2,
    "stem": "一台制冷设备由50 W马达驱动，外界空气温度恒为27°C。要冻结2 kg、0°C的水，水的凝固潜热为 \\(3.35\\times10^5\\,\\mathrm{J\\,kg^{-1}}\\)。按最理想的可逆制冷情况，至少需要多长时间？",
    "options": [
      "约 \\(13.4\\,\\mathrm{min}\\)",
      "约 \\(22.1\\,\\mathrm{min}\\)",
      "约 \\(2.21\\,\\mathrm{min}\\)",
      "约 \\(223\\,\\mathrm{min}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "冻结阶段水温保持 \\(T_c=273.15\\,\\mathrm K\\)，环境为 \\(T_h=300.15\\,\\mathrm K\\)。必须从水中移走潜热 \\(Q_c=mL=6.70\\times10^5\\,\\mathrm J\\)。最高制冷系数 \\(\\varepsilon_C=T_c/(T_h-T_c)=273.15/27\\approx10.12\\)，因此最少输入功 \\(W_{\\min}=Q_c/\\varepsilon_C\\approx6.62\\times10^4\\,\\mathrm J\\)。以50 W连续输入，\\(t_{\\min}=W_{\\min}/50\\approx1325\\,\\mathrm s=22.1\\,\\mathrm{min}\\)。热量移出功率可高于电功率，不能简单用潜热总量除以50 W。",
    "source": "宋锋、方爱平、刘松芬《热学》第8章习题8.12，印刷第293页（原题转换）",
    "bookSource": {
      "book": "song",
      "chapter": 8,
      "exercise": "8.12",
      "page": 293,
      "pdfPage": 308
    },
    "conversionNote": "将原题最少时间问题转为单选，原始功率、温度、质量、潜热全部保留。",
    "topic": "phases"
  }
];
  window.HEAT_BANK = window.HEAT_BANK || [];
  window.HEAT_BANK.push(...questions);
  window.HEAT_BOOK_TOPICS = window.HEAT_BOOK_TOPICS || {};
  Object.assign(window.HEAT_BOOK_TOPICS, {
  "bk-song-2-2": "first-law",
  "bk-song-2-5": "first-law",
  "bk-song-2-7": "first-law",
  "bk-song-2-9": "first-law",
  "bk-song-2-11": "first-law",
  "bk-song-2-12": "first-law",
  "bk-song-2-13": "first-law",
  "bk-song-2-15": "first-law",
  "bk-song-3-1": "second-law",
  "bk-song-3-3": "second-law",
  "bk-song-3-4": "second-law",
  "bk-song-3-5": "second-law",
  "bk-song-3-6": "second-law",
  "bk-song-3-8": "second-law",
  "bk-song-3-11": "second-law",
  "bk-song-6-4": "transport",
  "bk-song-6-5": "transport",
  "bk-song-6-6": "transport",
  "bk-song-6-7": "transport",
  "bk-song-6-9": "transport",
  "bk-song-6-12": "transport",
  "bk-song-6-13": "transport",
  "bk-song-6-15": "transport",
  "bk-song-6-17": "transport",
  "bk-song-7-5": "interfaces",
  "bk-song-7-8": "interfaces",
  "bk-song-7-9": "interfaces",
  "bk-song-7-10": "interfaces",
  "bk-song-7-14": "interfaces",
  "bk-song-7-16": "interfaces",
  "bk-song-8-1": "phases",
  "bk-song-8-2": "phases",
  "bk-song-8-3": "phases",
  "bk-song-8-5": "phases",
  "bk-song-8-10": "phases",
  "bk-song-8-12": "phases"
});
})();
