// 32 distinct original textbook exercises, transcribed and converted after page-by-page verification.
// Source evidence: .exam-qa/v5-book-audit/chang-provenance.json
window.HEAT_BANK = window.HEAT_BANK || [];
window.HEAT_BANK.push(...[
  {
    "id": "bk-chang-1-1",
    "family": "bk-chang-1-1",
    "type": "single",
    "points": 2,
    "stem": "投掷一枚均匀骰子，出现3或5的概率为 \\(P_1\\)；独立投掷三枚均匀骰子，点数总和为6的概率为 \\(P_2\\)。\\((P_1,P_2)\\) 是哪一组？",
    "options": [
      "\\(\\left(\\frac13,\\frac5{108}\\right)\\)",
      "\\(\\left(\\frac16,\\frac5{108}\\right)\\)",
      "\\(\\left(\\frac13,\\frac1{36}\\right)\\)",
      "\\(\\left(\\frac13,\\frac1{216}\\right)\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "一枚骰子有6个等可能结果，3与5互斥，所以 \\(P_1=2/6=1/3\\)。三枚骰子的有序结果共有 \\(6^3=216\\) 个。总和为6的类型是 \\((1,1,4)\\)、\\((1,2,3)\\)、\\((2,2,2)\\)，分别有3、6、1种排列，因此 \\(P_2=(3+6+1)/216=5/108\\)。不能只数三种无序组合，因为它们的排列数不同。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-1 · 印刷14页（PDF第28页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-1",
      "page": 14,
      "pdfPage": 28
    },
    "conversion": "合并原题两问为一题；补明均匀骰子与独立投掷的通常概率模型。"
  },
  {
    "id": "bk-chang-1-2",
    "family": "bk-chang-1-2",
    "type": "single",
    "points": 2,
    "stem": "同时独立投掷三枚均匀骰子。恰好只有一枚出现1的概率为 \\(P\\)，至少有一枚出现1的概率为 \\(Q\\)。\\((P,Q)\\) 是哪一组？",
    "options": [
      "\\(\\left(\\frac{25}{216},\\frac{91}{216}\\right)\\)",
      "\\(\\left(\\frac{25}{72},\\frac{91}{216}\\right)\\)",
      "\\(\\left(\\frac{25}{72},\\frac{125}{216}\\right)\\)",
      "\\(\\left(\\frac16,\\frac12\\right)\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "“恰好一个1”先选出哪枚骰子出现1，再要求另外两枚均不为1：\\(P=\\binom31(1/6)(5/6)^2=25/72\\)。“至少一个1”的对立事件是三个都不为1，因此 \\(Q=1-(5/6)^3=91/216\\)。直接把三个 \\(1/6\\) 相加会把多个1同时出现的情况重复计算。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-2 · 印刷14页（PDF第28页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-2",
      "page": 14,
      "pdfPage": 28
    },
    "conversion": "选取并合并原题第(4)、(5)问；其余小问不重复拆成新题。"
  },
  {
    "id": "bk-chang-1-3",
    "family": "bk-chang-1-3",
    "type": "single",
    "points": 1,
    "stem": "从一副去掉大小王的52张扑克牌中，等可能地一次抽取2张，两张都是黑桃的概率是多少？",
    "options": [
      "\\(\\frac1{16}\\)",
      "\\(\\frac{13}{51}\\)",
      "\\(\\frac1{17}\\)",
      "\\(\\frac14\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "共有 \\(\\binom{52}{2}\\) 种等可能的两张牌组合，其中两张黑桃有 \\(\\binom{13}{2}\\) 种。因此 \\(P=\\binom{13}{2}/\\binom{52}{2}=13\\times12/(52\\times51)=1/17\\)。也可依次相乘 \\((13/52)(12/51)\\)。抽后不放回，第二次黑桃的概率是 \\(12/51\\)，不是 \\(13/52\\)。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-3 · 印刷14页（PDF第28页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-3",
      "page": 14,
      "pdfPage": 28
    },
    "conversion": "原题直接改为单选，保留52张牌及取2张条件。"
  },
  {
    "id": "bk-chang-1-4",
    "family": "bk-chang-1-4",
    "type": "single",
    "points": 2,
    "stem": "盒中有16个球：6个玻璃球中2个为红色，10个木球中3个为红色，其余均为蓝色。任取1球。取到蓝球、玻璃球、蓝色玻璃球的概率依次为哪一组？",
    "options": [
      "\\(\\frac{11}{16},\\ \\frac38,\\ \\frac{33}{128}\\)",
      "\\(\\frac{11}{16},\\ \\frac58,\\ \\frac7{16}\\)",
      "\\(\\frac5{16},\\ \\frac38,\\ \\frac18\\)",
      "\\(\\frac{11}{16},\\ \\frac38,\\ \\frac14\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "蓝色玻璃球有 \\(6-2=4\\) 个，蓝色木球有 \\(10-3=7\\) 个。故 \\(P(\\text{蓝})=11/16\\)，\\(P(\\text{玻璃})=6/16=3/8\\)，\\(P(\\text{蓝且玻璃})=4/16=1/4\\)。交事件应直接数满足两个条件的球；本题颜色与材质不独立，不能把前两个概率相乘作为第三个。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-4 · 印刷14页（PDF第28页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-4",
      "page": 14,
      "pdfPage": 28
    },
    "conversion": "合并原题三问为一组数值选择。"
  },
  {
    "id": "bk-chang-1-5",
    "family": "bk-chang-1-5",
    "type": "single",
    "points": 2,
    "stem": "袋中有100个同大小、同重量的球，其中5白、95红。等可能地不放回取出50个。无白球的概率为 \\(P_0\\)，恰有2白球的概率为 \\(P_2\\)。哪组表达式正确？",
    "options": [
      "\\(P_0=\\dfrac{\\binom{95}{50}}{\\binom{100}{50}},\\quad P_2=\\dfrac{\\binom52\\binom{95}{48}}{\\binom{100}{50}}\\)",
      "\\(P_0=0.95^{50},\\quad P_2=\\binom{50}{2}0.05^2 0.95^{48}\\)",
      "\\(P_0=\\dfrac{\\binom{95}{50}}{\\binom{100}{50}},\\quad P_2=\\dfrac{\\binom52\\binom{95}{50}}{\\binom{100}{50}}\\)",
      "\\(P_0=\\dfrac1{\\binom{100}{50}},\\quad P_2=\\dfrac{\\binom52}{\\binom{100}{50}}\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "全部样本是100个球中选50个，共 \\(\\binom{100}{50}\\) 种。没有白球就从95个红球中选50个；恰有2个白球就先从5白球中选2个，再从95红球中选48个。因此得到所选两式，数值约为 \\(P_0=0.02814\\)、\\(P_2=0.31891\\)。这是不放回的超几何计数；独立重复抽取的二项分布不是本题精确模型。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-5 · 印刷14页（PDF第28页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-5",
      "page": 14,
      "pdfPage": 28
    },
    "conversion": "合并原题两问，保留组合数形式，未改变抽样规模。"
  },
  {
    "id": "bk-chang-1-6",
    "family": "bk-chang-1-6",
    "type": "single",
    "points": 1,
    "stem": "甲、乙同时向一架敌机射击，甲击中概率为0.6，乙击中概率为0.5。按两人射击结果相互独立的模型，敌机至少被击中一次的概率是多少？",
    "options": [
      "\\(0.3\\)",
      "\\(0.8\\)",
      "\\(0.5\\)",
      "\\(0.6\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "敌机未被击中的条件是甲、乙都未击中。独立性给出 \\(P(\\text{都未中})=(1-0.6)(1-0.5)=0.2\\)，故 \\(P(\\text{至少一中})=1-0.2=0.8\\)。也可用并事件公式 \\(0.6+0.5-0.6\\times0.5\\)。若不假定独立，只知道两人的边缘命中概率不能唯一确定答案。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-6 · 印刷14页（PDF第28页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-6",
      "page": 14,
      "pdfPage": 28
    },
    "conversion": "原题改为单选；明确原题计算所需但未明说的独立性。"
  },
  {
    "id": "bk-chang-1-7",
    "family": "bk-chang-1-7",
    "type": "single",
    "points": 2,
    "stem": "五人排队抓阄，等可能地决定两张电影票的获得者，每人至多一张。前两人都未得到票的概率为 \\(P\\)，第三人得到票的概率为 \\(Q\\)。\\((P,Q)\\) 是哪一组？",
    "options": [
      "\\(\\left(\\frac35,\\frac25\\right)\\)",
      "\\(\\left(\\frac3{10},\\frac15\\right)\\)",
      "\\(\\left(\\frac3{10},\\frac25\\right)\\)",
      "\\(\\left(\\frac25,\\frac25\\right)\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "两张票的获得者共有 \\(\\binom52=10\\) 种等可能组合。前两人都没票，意味着两名获得者均在后三人中，故 \\(P=\\binom32/\\binom52=3/10\\)。第三人有票的组合有 \\(\\binom41=4\\) 种，故 \\(Q=4/10=2/5\\)。抓阄使五人地位对称，排在第三并不降低其获票概率。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-7 · 印刷14页（PDF第28页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-7",
      "page": 14,
      "pdfPage": 28
    },
    "conversion": "选取并合并原题第(2)问中的两项，保留抓阄而非先到先得的情境。"
  },
  {
    "id": "bk-chang-1-8",
    "family": "bk-chang-1-8",
    "type": "single",
    "points": 2,
    "stem": "微粒从原点出发，在 \\(x\\) 轴上作10次相互独立的随机位移，每次等概率向左或向右移动1单位。最终回到原点的概率为 \\(P_0\\)，最终坐标为 \\(+6\\) 或 \\(-6\\) 的概率为 \\(P_6\\)。哪一组正确？",
    "options": [
      "\\(\\left(P_0,P_6\\right)=\\left(\\frac{63}{256},\\frac{45}{1024}\\right)\\)",
      "\\(\\left(P_0,P_6\\right)=\\left(\\frac12,\\frac12\\right)\\)",
      "\\(\\left(P_0,P_6\\right)=\\left(\\frac5{1024},\\frac{45}{512}\\right)\\)",
      "\\(\\left(P_0,P_6\\right)=\\left(\\frac{63}{256},\\frac{45}{512}\\right)\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "若向右走了 \\(r\\) 步，终点坐标为 \\(x=r-(10-r)=2r-10\\)。回到原点要求 \\(r=5\\)，故 \\(P_0=\\binom{10}{5}/2^{10}=63/256\\)。到 \\(+6\\) 要求 \\(r=8\\)，到 \\(-6\\) 要求 \\(r=2\\)，所以 \\(P_6=[\\binom{10}{8}+\\binom{10}{2}]/2^{10}=45/512\\)。只算 \\(+6\\) 会少一半。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-8 · 印刷14–15页（PDF第28–29页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-8",
      "page": 14,
      "pdfPage": 28,
      "endPage": 15,
      "pdfEndPage": 29
    },
    "conversion": "合并跨页的原题两问；明示各步独立。"
  },
  {
    "id": "bk-chang-1-11",
    "family": "bk-chang-1-11",
    "type": "single",
    "points": 1,
    "stem": "有 \\(N\\) 个粒子，归一化速率概率密度在 \\(0<v\\le v_0\\) 为常数 \\(c\\)，在其余范围为0。常数 \\(c\\) 与平均速率 \\(\\bar v\\) 分别是多少？",
    "options": [
      "\\(c=\\frac1{v_0},\\quad\\bar v=\\frac{v_0}{2}\\)",
      "\\(c=\\frac{N}{v_0},\\quad\\bar v=\\frac{v_0}{2}\\)",
      "\\(c=\\frac1{v_0},\\quad\\bar v=v_0\\)",
      "\\(c=v_0,\\quad\\bar v=\\frac1{2v_0}\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "概率密度满足 \\(\\int_0^{v_0}c\\,\\mathrm dv=cv_0=1\\)，因此 \\(c=1/v_0\\)。平均速率为 \\(\\bar v=\\int_0^{v_0}v c\\,\\mathrm dv=cv_0^2/2=v_0/2\\)。\\(Nf(v)\\) 才是按粒子数计的分布密度；\\(f(v)\\) 自身的积分为1，不是 \\(N\\)。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-11 · 印刷15页（PDF第29页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-11",
      "page": 15,
      "pdfPage": 29
    },
    "conversion": "选取原题第(2)、(3)问；省略作图问。"
  },
  {
    "id": "bk-chang-1-12",
    "family": "bk-chang-1-12",
    "type": "single",
    "points": 1,
    "stem": "系统由 \\(N\\) 个粒子组成，各粒子的速率可任意分布。方均根速率 \\(v_{\\rm rms}=\\sqrt{\\overline{v^2}}\\) 与平均速率 \\(\\bar v\\) 的关系及等号条件，哪项正确？",
    "options": [
      "总有 \\(v_{\\rm rms}\\le\\bar v\\)；等号当且仅当所有粒子的速率相同",
      "总有 \\(v_{\\rm rms}\\ge\\bar v\\)；等号当且仅当所有粒子的速率相同",
      "总有 \\(v_{\\rm rms}=\\bar v\\)，与速率分布无关",
      "只有服从麦克斯韦分布时，才有 \\(v_{\\rm rms}\\ge\\bar v\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "由平方非负，\\(\\overline{(v-\\bar v)^2}=\\overline{v^2}-\\bar v^2\\ge0\\)。由于速率与其均值均非负，开方得到 \\(\\sqrt{\\overline{v^2}}\\ge\\bar v\\)。等号要求每项 \\((v_i-\\bar v)^2\\) 都为零，即所有速率相同。证明只用到方差非负，不要求平衡态或麦克斯韦分布；速度方向可以不同。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第1章习题1-12 · 印刷15页（PDF第29页）",
    "bookSource": {
      "book": "chang",
      "chapter": 1,
      "exercise": "1-12",
      "page": 15,
      "pdfPage": 29
    },
    "conversion": "将原题证明与等号条件两问合并为判断选择。"
  },
  {
    "id": "bk-chang-2-4",
    "family": "bk-chang-2-4",
    "type": "single",
    "points": 2,
    "stem": "定容气体温度计在水的三相点 \\(273.16\\,\\mathrm K\\) 时压强为 \\(6.667\\,\\mathrm{kPa}\\)。按理想气体温标，测量 \\(300\\,\\mathrm K\\) 时的压强，以及测得 \\(9.066\\,\\mathrm{kPa}\\) 时的温度，依次约为多少？",
    "options": [
      "\\(6.070\\,\\mathrm{kPa},\\quad371.45\\,\\mathrm K\\)",
      "\\(7.322\\,\\mathrm{kPa},\\quad98.30\\,\\mathrm K\\)",
      "\\(7.322\\,\\mathrm{kPa},\\quad371.45\\,\\mathrm K\\)",
      "\\(7.322\\,\\mathrm{kPa},\\quad300.00\\,\\mathrm K\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "在气体物质的量与体积不变、理想气体近似成立时，\\(p/T\\) 为常数。故 \\(p=6.667\\times300/273.16=7.322\\,\\mathrm{kPa}\\)；反过来 \\(T=273.16\\times9.066/6.667=371.45\\,\\mathrm K\\)。气体温度计的比例式应使用开尔文温度。本题沿用教材的三相点标定数值，并不把它误称为现行开尔文的定义。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-4 · 印刷42页（PDF第56页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-4",
      "page": 42,
      "pdfPage": 56
    },
    "conversion": "合并原题两问；补明理想气体温标条件与教材三相点标定值。"
  },
  {
    "id": "bk-chang-2-5",
    "family": "bk-chang-2-5",
    "type": "single",
    "points": 2,
    "stem": "某定容气体温度计按摄氏温标线性刻度，冰点、汽点压强分别为 \\(40.53\\,\\mathrm{kPa}\\)、\\(55.32\\,\\mathrm{kPa}\\)。压强为 \\(10.13\\,\\mathrm{kPa}\\) 时的温度，以及置于沸点为 \\(444.67^\\circ\\mathrm C\\) 的硫蒸气中时的压强，依次约为多少？",
    "options": [
      "\\(-205.5^\\circ\\mathrm C,\\quad65.77\\,\\mathrm{kPa}\\)",
      "\\(-24.99^\\circ\\mathrm C,\\quad106.3\\,\\mathrm{kPa}\\)",
      "\\(-67.61^\\circ\\mathrm C,\\quad106.3\\,\\mathrm{kPa}\\)",
      "\\(-205.5^\\circ\\mathrm C,\\quad106.3\\,\\mathrm{kPa}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "由冰、汽两点的线性标定，\\(t=100(p-p_i)/(p_s-p_i)\\)。代入原题 \\(p_i=40.53\\)、\\(p_s=55.32\\)，得 \\(t=100(10.13-40.53)/(55.32-40.53)=-205.54^\\circ\\mathrm C\\)。反解得 \\(p=p_i+(p_s-p_i)t/100=40.53+14.79\\times4.4467=106.2967\\,\\mathrm{kPa}\\)。这里按原题两点刻度作计算，不能另换成 \\(p/273.15\\) 的单点比例标定。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-5 · 印刷42页（PDF第56页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-5",
      "page": 42,
      "pdfPage": 56
    },
    "conversion": "合并原题两问，保留原书线性刻度和所有数值。"
  },
  {
    "id": "bk-chang-2-6",
    "family": "bk-chang-2-6",
    "type": "single",
    "points": 2,
    "stem": "定压气体温度计在水三相点、汽点的体积比的低压极限为 \\(V_{\\rm tr}/V_s=0.732038\\)。取三相点温度 \\(273.16\\,\\mathrm K\\)。铅熔点为 \\(600.65\\,\\mathrm K\\)。汽点温度和汽点与铅熔点时体积比 \\(V_s/V_{\\rm Pb}\\) 依次约为多少？",
    "options": [
      "\\(373.15\\,\\mathrm K,\\quad0.62124\\)",
      "\\(200.00\\,\\mathrm K,\\quad0.3330\\)",
      "\\(373.15\\,\\mathrm K,\\quad1.6097\\)",
      "\\(373.15\\,\\mathrm K,\\quad0.732038\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "固定压强和气体物质的量时，理想气体的 \\(V/T\\) 为常数。因此 \\(T_s=T_{\\rm tr}/0.732038=373.1500\\,\\mathrm K\\)。同一温度计的另一体积比为 \\(V_s/V_{\\rm Pb}=T_s/600.65=0.62124\\)。题给低压极限用来排除气体偏离理想状态的影响；温度比必须用绝对温度。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-6 · 印刷43页（PDF第57页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-6",
      "page": 43,
      "pdfPage": 57
    },
    "conversion": "合并原题两问；按教材三相点温度计算。"
  },
  {
    "id": "bk-chang-2-7",
    "family": "bk-chang-2-7",
    "type": "single",
    "points": 2,
    "stem": "两支相同定容空气温度计的充气量不同，水三相点压强分别为 \\(53.33\\,\\mathrm{kPa}\\)、\\(106.66\\,\\mathrm{kPa}\\)。测同一物体时读数分别为 \\(373.20\\,\\mathrm K\\)、\\(373.25\\,\\mathrm K\\)。按低压读数对三相点压强作线性外推，物体的热力学温度约为多少？",
    "options": [
      "\\(373.20\\,\\mathrm K\\)",
      "\\(373.15\\,\\mathrm K\\)",
      "\\(373.225\\,\\mathrm K\\)",
      "\\(373.30\\,\\mathrm K\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "设低压下的读数为 \\(T_{\\rm read}=T+a p_{\\rm tr}\\)，真正的理想气体温度对应 \\(p_{\\rm tr}\\to0\\) 的截距。第二支的三相点压强恰为第一支的2倍，所以 \\(T=2T_1-T_2=2\\times373.20-373.25=373.15\\,\\mathrm K\\)。两个读数取平均并不能消去与充气压强成正比的非理想误差。线性外推是本题采用的低压近似。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-7 · 印刷43页（PDF第57页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-7",
      "page": 43,
      "pdfPage": 57
    },
    "conversion": "原题改为单选；显式说明教材所用低压线性外推近似。"
  },
  {
    "id": "bk-chang-2-9",
    "family": "bk-chang-2-9",
    "type": "single",
    "points": 1,
    "stem": "某热电偶的参考端保持在冰点，按原题校准关系 \\(\\varepsilon=\\alpha t+\\beta t^2\\)，其中 \\(\\alpha=7.4\\times10^{-3}\\,\\mathrm{mV}/{}^\\circ\\mathrm C\\)，\\(\\beta=2.1\\times10^{-6}\\,\\mathrm{mV}/({}^\\circ\\mathrm C)^2\\)。在 \\(700^\\circ\\mathrm C\\)、\\(1000^\\circ\\mathrm C\\) 时，热电动势依次为多少？",
    "options": [
      "\\(5.180\\,\\mathrm{mV},\\quad7.400\\,\\mathrm{mV}\\)",
      "\\(6.209\\,\\mathrm{mV},\\quad7.4021\\,\\mathrm{mV}\\)",
      "\\(6.209\\,\\mathrm{mV},\\quad9.500\\,\\mathrm{mV}\\)",
      "\\(9.500\\,\\mathrm{mV},\\quad6.209\\,\\mathrm{mV}\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "校准式中的 \\(t\\) 是以摄氏度计的温度，不应擅自换成开尔文。代入得 \\(\\varepsilon_{700}=0.0074\\times700+0.0000021\\times700^2=5.180+1.029=6.209\\,\\mathrm{mV}\\)；\\(\\varepsilon_{1000}=7.400+2.100=9.500\\,\\mathrm{mV}\\)。二次项并不小到可以忽略。本题使用教材所给历史仪器的校准模型，不把它当作现行通用测温标准。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-9 · 印刷43页（PDF第57页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-9",
      "page": 43,
      "pdfPage": 57
    },
    "conversion": "选取原题四个给定温度中的700°C与1000°C，省略作图问；不另造温度数据。"
  },
  {
    "id": "bk-chang-2-10",
    "family": "bk-chang-2-10",
    "type": "single",
    "points": 1,
    "stem": "正常人体温度为 \\(36\\!\\sim\\!37^\\circ\\mathrm C\\)；原题取冰点 \\(0^\\circ\\mathrm C\\)、汽点 \\(100^\\circ\\mathrm C\\)。这三个温度范围或温度对应的华氏读数依次为哪一组？",
    "options": [
      "\\(64.8\\!\\sim\\!66.6^\\circ\\mathrm F;\\quad0^\\circ\\mathrm F;\\quad180^\\circ\\mathrm F\\)",
      "\\(68\\!\\sim\\!69^\\circ\\mathrm F;\\quad32^\\circ\\mathrm F;\\quad132^\\circ\\mathrm F\\)",
      "\\(96.8\\!\\sim\\!98.6^\\circ\\mathrm F;\\quad0^\\circ\\mathrm F;\\quad100^\\circ\\mathrm F\\)",
      "\\(96.8\\!\\sim\\!98.6^\\circ\\mathrm F;\\quad32^\\circ\\mathrm F;\\quad212^\\circ\\mathrm F\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "两种温标之间满足 \\(t_{\\mathrm F}=(9/5)t_{\\mathrm C}+32\\)。由此 \\(36^\\circ\\mathrm C\\to96.8^\\circ\\mathrm F\\)，\\(37^\\circ\\mathrm C\\to98.6^\\circ\\mathrm F\\)，冰点为 \\(32^\\circ\\mathrm F\\)，汽点为 \\(212^\\circ\\mathrm F\\)。\\(9/5\\) 用于温差换算；换算温度读数本身时还要加32。此处的36～37°C是原题给定值，并非医学判断题。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-10 · 印刷43页（PDF第57页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-10",
      "page": 43,
      "pdfPage": 57
    },
    "conversion": "合并原题体温、冰点、汽点的换算。"
  },
  {
    "id": "bk-chang-2-22",
    "family": "bk-chang-2-22",
    "type": "single",
    "points": 2,
    "stem": "氧气钢瓶容积为 \\(0.032\\,\\mathrm{m^3}\\)，充满时压强为 \\(13.17\\,\\mathrm{MPa}\\)，降到 \\(1.013\\,\\mathrm{MPa}\\) 就必须补充。实验室每天需 \\(0.40\\,\\mathrm{m^3}\\)、压强为 \\(0.1013\\,\\mathrm{MPa}\\) 的氧气。按各状态同温的理想气体近似，一瓶可供使用约多少天？",
    "options": [
      "\\(9.60\\) 天",
      "\\(10.40\\) 天",
      "\\(0.960\\) 天",
      "\\(96.0\\) 天"
    ],
    "answer": [
      0
    ],
    "explanation": "可以使用的氧气量对应钢瓶压力的下降量，不能把规定保留的气体也算入。设每天所需气体的物质的量为 \\(\\nu_d\\)，同温下有 \\(\\nu_dRT=p_dV_d\\)，可用量满足 \\(\\nu_{\\rm use}RT=(p_{\\max}-p_{\\min})V\\)。故天数 \\(D=(13.17-1.013)\\times0.032/(0.1013\\times0.40)=9.6008\\)。这里是按连续使用量折算的天数，若只计完整供气日则为9个完整日。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-22 · 印刷44页（PDF第58页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-22",
      "page": 44,
      "pdfPage": 58
    },
    "conversion": "保留原题全部供气数据；补明同温理想气体模型与按连续量折算天数。"
  },
  {
    "id": "bk-chang-2-37",
    "family": "bk-chang-2-37",
    "type": "single",
    "points": 1,
    "stem": "按原题给定模型，金星大气按体积计由95%的 \\(\\mathrm{CO_2}\\) 和5%的 \\(\\mathrm{N_2}\\) 组成。将混合气体视为理想气体，取两者摩尔质量为44、\\(28\\,\\mathrm{g/mol}\\)，平均摩尔质量是多少？",
    "options": [
      "\\(36.0\\,\\mathrm{g/mol}\\)",
      "\\(43.2\\,\\mathrm{g/mol}\\)",
      "\\(28.8\\,\\mathrm{g/mol}\\)",
      "\\(43.9\\,\\mathrm{g/mol}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "同温、同压下，理想气体的分体积正比于物质的量，所以给定的体积分数就是摩尔分数。平均摩尔质量 \\(\\bar M=\\sum_i x_iM_i=0.95\\times44+0.05\\times28=43.2\\,\\mathrm{g/mol}\\)。质量分数已知时才应使用 \\(1/\\bar M=\\sum_i w_i/M_i\\)，不可把两种加权公式混用。本题沿用教材题设比例。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第2章习题2-37 · 印刷46页（PDF第60页）",
    "bookSource": {
      "book": "chang",
      "chapter": 2,
      "exercise": "2-37",
      "page": 46,
      "pdfPage": 60
    },
    "conversion": "原题直接转单选；明确按原题模型而非引用现今行星实测组成。"
  },
  {
    "id": "bk-chang-3-3",
    "family": "bk-chang-3-3",
    "type": "single",
    "points": 2,
    "stem": "质量为 \\(10\\,\\mathrm g\\) 的氮气，压强 \\(1.013\\times10^5\\,\\mathrm{Pa}\\)，体积 \\(7700\\,\\mathrm{cm^3}\\)。按理想气体近似，取 \\(M_{\\mathrm{N_2}}=28\\,\\mathrm{g/mol}\\)、\\(N_A=6.022\\times10^{23}\\,\\mathrm{mol^{-1}}\\)，氮分子的平均平动动能约是多少？",
    "options": [
      "\\(3.63\\times10^{-21}\\,\\mathrm J\\)",
      "\\(5.44\\times10^{-18}\\,\\mathrm J\\)",
      "\\(5.44\\times10^{-21}\\,\\mathrm J\\)",
      "\\(3.28\\times10^3\\,\\mathrm J\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "氮气的物质的量为 \\(\\nu=10/28\\,\\mathrm{mol}\\)，分子数 \\(N=\\nu N_A\\)。分子运动论给出 \\(pV=(2/3)N\\bar\\varepsilon_{\\rm tr}\\)，故 \\(\\bar\\varepsilon_{\\rm tr}=3pV/(2N)\\)。体积应换为 \\(7.700\\times10^{-3}\\,\\mathrm{m^3}\\)，于是 \\(\\bar\\varepsilon_{\\rm tr}=5.44\\times10^{-21}\\,\\mathrm J\\)。题目只问单分子的平动能，不能加上氮分子的转动能，也不能回答整摩尔的能量。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-3 · 印刷81页（PDF第95页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-3",
      "page": 81,
      "pdfPage": 95
    },
    "conversion": "原题转单选；只补列通用摩尔质量与阿伏伽德罗常数便于计算。"
  },
  {
    "id": "bk-chang-3-4",
    "family": "bk-chang-3-4",
    "type": "single",
    "points": 2,
    "stem": "某气体的温度 \\(T=273\\,\\mathrm K\\)，压强 \\(p=1.01\\times10^3\\,\\mathrm{Pa}\\)，质量密度 \\(\\rho=1.24\\times10^{-2}\\,\\mathrm{kg/m^3}\\)。按理想气体近似，分子方均根速率和气体摩尔质量依次约为多少？可取 \\(R=8.314\\,\\mathrm{J/(mol\\,K)}\\)。",
    "options": [
      "\\(285\\,\\mathrm{m/s},\\quad27.9\\,\\mathrm{g/mol}\\)",
      "\\(494\\,\\mathrm{m/s},\\quad2.79\\,\\mathrm{g/mol}\\)",
      "\\(4940\\,\\mathrm{m/s},\\quad279\\,\\mathrm{g/mol}\\)",
      "\\(494\\,\\mathrm{m/s},\\quad27.9\\,\\mathrm{g/mol}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "动理论关系 \\(p=\\rho\\overline{v^2}/3\\) 给出 \\(v_{\\rm rms}=\\sqrt{3p/\\rho}=494.3\\,\\mathrm{m/s}\\)。另一方面，由 \\(p=\\rho RT/M\\) 得 \\(M=\\rho RT/p=2.787\\times10^{-2}\\,\\mathrm{kg/mol}=27.9\\,\\mathrm{g/mol}\\)。此结果与氮气的摩尔质量接近，但摩尔质量约28g/mol并不能唯一确定化学种类，例如一氧化碳也接近此值，因此本题只要求可由数据确定的两项。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-4 · 印刷81页（PDF第95页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-4",
      "page": 81,
      "pdfPage": 95
    },
    "conversion": "合并原题方均根速率与摩尔质量两问；不把仅凭摩尔质量鉴定气体作为唯一答案。"
  },
  {
    "id": "bk-chang-3-8",
    "family": "bk-chang-3-8",
    "type": "single",
    "points": 2,
    "stem": "氧气的范德瓦耳斯常量 \\(b=0.0315\\,\\mathrm{m^3/kmol}\\)，并知 \\(b\\) 约等于1摩尔气体所有分子实际体积总和的4倍。把分子视为直径为 \\(d\\) 的球，取 \\(N_A=6.022\\times10^{23}\\,\\mathrm{mol^{-1}}\\)，氧分子直径约为多少？",
    "options": [
      "\\(2.92\\times10^{-10}\\,\\mathrm m\\)",
      "\\(1.84\\times10^{-10}\\,\\mathrm m\\)",
      "\\(4.64\\times10^{-10}\\,\\mathrm m\\)",
      "\\(2.92\\times10^{-9}\\,\\mathrm m\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "先统一每摩尔单位：\\(b=3.15\\times10^{-5}\\,\\mathrm{m^3/mol}\\)。一个球形分子的体积为 \\(\\pi d^3/6\\)，故 \\(b=4N_A\\pi d^3/6=(2\\pi/3)N_Ad^3\\)。因此 \\(d=[3b/(2\\pi N_A)]^{1/3}=2.92\\times10^{-10}\\,\\mathrm m\\)。这里 \\(b\\) 对应排除体积而非分子实际体积之和；“4倍”不能遗漏。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-8 · 印刷81页（PDF第95页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-8",
      "page": 81,
      "pdfPage": 95
    },
    "conversion": "原题直接转单选，保留原b值及其与实际分子体积关系。"
  },
  {
    "id": "bk-chang-3-11",
    "family": "bk-chang-3-11",
    "type": "single",
    "points": 2,
    "stem": "二维平衡理想气体的分子只能在同一平面内运动，运动方向在平面内各向同性。设 \\(n\\) 是单位面积内的分子数，归一化速率密度为 \\(f(v)\\)，平均速率为 \\(\\bar v\\)。每单位时间撞在单位长度直壁上的分子数是多少？",
    "options": [
      "\\(\\dfrac{n\\bar v}{4}\\)",
      "\\(\\dfrac{n\\bar v}{\\pi}\\)",
      "\\(\\dfrac{n\\bar v}{2}\\)",
      "\\(n\\bar v\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "以壁面内法线为角度零点，射向壁面的方向为 \\(-\\pi/2<\\theta<\\pi/2\\)，在全部 \\(2\\pi\\) 角度内均匀分布。时间 \\(\\mathrm dt\\) 内可碰壁的条带宽度为 \\(v\\cos\\theta\\,\\mathrm dt\\)。积分得 \\(J=n\\int_0^\\infty vf(v)\\,\\mathrm dv\\,(1/2\\pi)\\int_{-\\pi/2}^{\\pi/2}\\cos\\theta\\,\\mathrm d\\theta=n\\bar v/\\pi\\)。\\(n\\bar v/4\\) 是三维碰单位面积壁的结果，本题的 \\(n\\) 为面数密度。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-11 · 印刷82页（PDF第96页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-11",
      "page": 82,
      "pdfPage": 96
    },
    "conversion": "将原题待证公式改为选择；显式指出二维数密度的单位及方向对称性。"
  },
  {
    "id": "bk-chang-3-12",
    "family": "bk-chang-3-12",
    "type": "single",
    "points": 2,
    "stem": "气体分子质量为 \\(m_0\\)，已知归一化速率概率密度 \\(f(v)\\)。令平动动能 \\(\\varepsilon=m_0v^2/2\\)，不指定 \\(f\\) 的具体形式。当 \\(\\varepsilon>0\\) 时，动能概率密度 \\(\\varphi(\\varepsilon)\\) 应为哪一式？",
    "options": [
      "\\(\\varphi(\\varepsilon)=f\\!\\left(\\sqrt{2\\varepsilon/m_0}\\right)\\sqrt{2m_0\\varepsilon}\\)",
      "\\(\\varphi(\\varepsilon)=f\\!\\left(\\sqrt{2\\varepsilon/m_0}\\right)\\)",
      "\\(\\varphi(\\varepsilon)=\\dfrac{f\\!\\left(\\sqrt{2\\varepsilon/m_0}\\right)}{\\sqrt{2m_0\\varepsilon}}\\)",
      "\\(\\varphi(\\varepsilon)=\\dfrac{f\\!\\left(\\sqrt{2\\varepsilon/m_0}\\right)}{2\\varepsilon}\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "同一批分子的概率不随变量的选取改变，所以 \\(\\varphi(\\varepsilon)\\,\\mathrm d\\varepsilon=f(v)\\,\\mathrm dv\\)。由 \\(v=\\sqrt{2\\varepsilon/m_0}\\) 可得 \\(\\mathrm dv/\\mathrm d\\varepsilon=1/(m_0v)=1/\\sqrt{2m_0\\varepsilon}\\)，代入即得答案。更换自变量时既要代换函数中的速率，还要乘雅可比因子；仅把 \\(v\\) 换成平方根会破坏归一化和量纲。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-12 · 印刷82页（PDF第96页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-12",
      "page": 82,
      "pdfPage": 96
    },
    "conversion": "将原题一般变量变换的推导改为公式选择，不擅加麦克斯韦分布假设。"
  },
  {
    "id": "bk-chang-3-15",
    "family": "bk-chang-3-15",
    "type": "single",
    "points": 1,
    "stem": "氧气在 \\(1.013\\times10^5\\,\\mathrm{Pa}\\) 下的分子平均自由程为 \\(6.8\\times10^{-8}\\,\\mathrm m\\)。温度及有效碰撞直径不变，要使平均自由程达到 \\(1.0\\,\\mathrm{mm}\\)，压强应约为多少？",
    "options": [
      "\\(68.9\\,\\mathrm{Pa}\\)",
      "\\(0.689\\,\\mathrm{Pa}\\)",
      "\\(1.49\\times10^9\\,\\mathrm{Pa}\\)",
      "\\(6.89\\,\\mathrm{Pa}\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "硬球稀薄气体模型中 \\(\\lambda=k_BT/(\\sqrt2\\pi d^2p)\\)。温度及直径相同，故 \\(p\\lambda\\) 不变。将目标自由程换成 \\(10^{-3}\\,\\mathrm m\\)，得 \\(p_2=p_1\\lambda_1/\\lambda_2=(1.013\\times10^5)(6.8\\times10^{-8})/10^{-3}=6.8884\\,\\mathrm{Pa}\\)。平均自由程越大，需要的压强越低；毫米与米的换算尤其容易造成三个数量级的误差。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-15 · 印刷82页（PDF第96页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-15",
      "page": 82,
      "pdfPage": 96
    },
    "conversion": "原题直接转单选，保留温度不变与所有原数值。"
  },
  {
    "id": "bk-chang-3-20",
    "family": "bk-chang-3-20",
    "type": "single",
    "points": 3,
    "stem": "在 \\(27^\\circ\\mathrm C\\) 的阴极射线管中，要求电子有至少90%的概率无碰撞到达 \\(20\\,\\mathrm{cm}\\) 远的阳极。空气分子有效直径取 \\(3.0\\times10^{-10}\\,\\mathrm m\\)。按电子直径可忽略、分子相对高速电子近似静止的硬球模型，允许的气压上限约为多少？可取 \\(k_B=1.38\\times10^{-23}\\,\\mathrm{J/K}\\)。",
    "options": [
      "\\(3.1\\times10^{-2}\\,\\mathrm{Pa}\\)",
      "\\(5.5\\times10^{-3}\\,\\mathrm{Pa}\\)",
      "\\(3.1\\times10^2\\,\\mathrm{Pa}\\)",
      "\\(2.0\\times10^{-1}\\,\\mathrm{Pa}\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "电子近似点粒子，碰到分子的条件是轨迹距分子球心小于 \\(d/2\\)，所以截面为 \\(\\sigma=\\pi d^2/4\\)。无碰撞概率为 \\(P_0=\\exp(-n\\sigma L)\\)，结合 \\(n=p/(k_BT)\\)，要求 \\(p\\le-k_BT\\ln0.90/(\\sigma L)\\)。代入 \\(T\\simeq300\\,\\mathrm K\\)、\\(L=0.20\\,\\mathrm m\\) 得上限约 \\(0.0309\\,\\mathrm{Pa}\\)。不能直接套相同气体分子之间的 \\(\\sqrt2\\pi d^2\\) 因子；那种模型的两粒子均在运动且碰撞几何也不同。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-20 · 印刷83页（PDF第97页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-20",
      "page": 83,
      "pdfPage": 97
    },
    "conversion": "原题转单选；明确原章高速电子近似及“保证90%”对应气压上限。"
  },
  {
    "id": "bk-chang-3-21",
    "family": "bk-chang-3-21",
    "type": "single",
    "points": 2,
    "stem": "电子枪发出 \\(100\\,\\mathrm{\\mu A}\\) 的电子束。气压为 \\(100\\,\\mathrm{Pa}\\) 时，距枪口 \\(10\\,\\mathrm{cm}\\) 的收集板收到未碰撞通过气体的电子流 \\(37\\,\\mathrm{\\mu A}\\)。温度不变，求此时电子平均自由程，以及气压降至 \\(50\\,\\mathrm{Pa}\\) 后的收集电流，依次约为多少？",
    "options": [
      "\\(0.270\\,\\mathrm m,\\quad74.0\\,\\mathrm{\\mu A}\\)",
      "\\(0.1006\\,\\mathrm m,\\quad60.8\\,\\mathrm{\\mu A}\\)",
      "\\(0.1006\\,\\mathrm m,\\quad74.0\\,\\mathrm{\\mu A}\\)",
      "\\(0.1006\\,\\mathrm m,\\quad18.5\\,\\mathrm{\\mu A}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "无碰撞通过长度 \\(L\\) 的电子流满足 \\(I/I_0=e^{-L/\\lambda}\\)。先由 \\(\\lambda=-0.10/\\ln(37/100)=0.10058\\,\\mathrm m\\) 求出自由程。同温时数密度正比于气压，压强减半使自由程加倍，因此 \\(I_2/I_0=e^{-L/(2\\lambda)}=\\sqrt{I_1/I_0}=\\sqrt{0.37}\\)，即 \\(I_2=60.83\\,\\mathrm{\\mu A}\\)。透射电流对气压是指数关系，不是简单反比。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第3章习题3-21 · 印刷83页（PDF第97页）",
    "bookSource": {
      "book": "chang",
      "chapter": 3,
      "exercise": "3-21",
      "page": 83,
      "pdfPage": 97
    },
    "conversion": "合并原题两问；补明降压过程温度不变。"
  },
  {
    "id": "bk-chang-4-4",
    "family": "bk-chang-4-4",
    "type": "single",
    "points": 2,
    "stem": "按教材题设，界山大坂海拔 \\(6700\\,\\mathrm m\\)，大气各处均为 \\(0^\\circ\\mathrm C\\)，平均摩尔质量 \\(28.9\\times10^{-3}\\,\\mathrm{kg/mol}\\)。某人在海平面每分钟呼吸17次。若每次吸入体积不变，要在该高度每分钟吸入相同质量的空气，需要约呼吸多少次？可取 \\(R=8.31\\,\\mathrm{J/(mol\\,K)}\\)、\\(g=9.8\\,\\mathrm{m/s^2}\\)。",
    "options": [
      "7次",
      "17次",
      "39次",
      "29次"
    ],
    "answer": [
      2
    ],
    "explanation": "等温大气满足 \\(p(h)/p_0=\\rho(h)/\\rho_0=\\exp[-Mgh/(RT)]\\)。每次吸入体积为同一 \\(V_b\\) 时，分钟吸入质量为 \\(f\\rho V_b\\)。为保持相同质量，\\(f_h=17\\rho_0/\\rho(h)=17\\exp[Mgh/(RT)]\\)。代入 \\(T=273.15\\,\\mathrm K\\) 得 \\(f_h\\simeq39.2\\) 次/分钟，故约39次。这里仅计算教材的等温、同潮气量模型，不是实际高原呼吸的医学预测。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第4章习题4-4 · 印刷109页（PDF第123页）",
    "bookSource": {
      "book": "chang",
      "chapter": 4,
      "exercise": "4-4",
      "page": 109,
      "pdfPage": 123
    },
    "conversion": "原题转单选；把“同样呼吸一次”的体积假设明确写出，保留原海拔及空气数据。"
  },
  {
    "id": "bk-chang-4-7",
    "family": "bk-chang-4-7",
    "type": "single",
    "points": 2,
    "stem": "空气中烟雾小颗粒的质量约为 \\(10^{-13}\\,\\mathrm g\\)，在 \\(300\\,\\mathrm K\\) 下作布朗运动。按经典热平衡模型，其方均根速率约为多少？若同一颗粒改处于同温氢气中，该方均根速率如何变化？可取 \\(k_B=1.38\\times10^{-23}\\,\\mathrm{J/K}\\)。",
    "options": [
      "约 \\(3.5\\times10^{-4}\\,\\mathrm{m/s}\\)；不变",
      "约 \\(1.1\\times10^{-2}\\,\\mathrm{m/s}\\)；变为原来的 \\(\\sqrt{29/2}\\) 倍",
      "约 \\(1.1\\times10^{-2}\\,\\mathrm{m/s}\\)；变为原来的 \\(2/29\\) 倍",
      "约 \\(1.1\\times10^{-2}\\,\\mathrm{m/s}\\)；不变"
    ],
    "answer": [
      3
    ],
    "explanation": "颗粒质量先换为 \\(m=10^{-16}\\,\\mathrm{kg}\\)。三个平动自由度各分配平均能量 \\(k_BT/2\\)，所以 \\(m\\overline{v^2}/2=3k_BT/2\\)，\\(v_{\\rm rms}=\\sqrt{3k_BT/m}=1.11\\times10^{-2}\\,\\mathrm{m/s}\\)。对同一颗粒，只要温度相同并已热平衡，这一瞬时速率方均值不取决于介质是空气还是氢气；介质会改变阻尼、碰撞及扩散过程，不能把介质分子的质量代入颗粒的速率式。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第4章习题4-7 · 印刷109页（PDF第123页）",
    "bookSource": {
      "book": "chang",
      "chapter": 4,
      "exercise": "4-7",
      "page": 109,
      "pdfPage": 123
    },
    "conversion": "合并原题两问，保留介质比较为空气与氢气。"
  },
  {
    "id": "bk-chang-4-15",
    "family": "bk-chang-4-15",
    "type": "single",
    "points": 1,
    "stem": "同一种气体在温度 \\(T_1\\) 时的分子方均根速率，等于在温度 \\(T_2\\) 时的平均速率。两态均服从麦克斯韦分布，求 \\(T_2/T_1\\)。",
    "options": [
      "\\(\\dfrac{3\\pi}{8}\\)",
      "\\(\\dfrac8{3\\pi}\\)",
      "\\(\\dfrac32\\)",
      "\\(\\dfrac\\pi4\\)"
    ],
    "answer": [
      0
    ],
    "explanation": "同一种气体的方均根速率为 \\(\\sqrt{3RT_1/M}\\)，平均速率为 \\(\\sqrt{8RT_2/(\\pi M)}\\)。二者相等，平方后得到 \\(3T_1=8T_2/\\pi\\)，因此 \\(T_2/T_1=3\\pi/8\\simeq1.178\\)。同温时方均根速率大于平均速率，所以要让平均速率追上前一态的方均根速率，\\(T_2\\) 应高于 \\(T_1\\)，可用于检查是否把比值取反。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第4章习题4-15 · 印刷110页（PDF第124页）",
    "bookSource": {
      "book": "chang",
      "chapter": 4,
      "exercise": "4-15",
      "page": 110,
      "pdfPage": 124
    },
    "conversion": "原题直接转单选；显式列出麦克斯韦平衡分布条件。"
  },
  {
    "id": "bk-chang-4-19",
    "family": "bk-chang-4-19",
    "type": "single",
    "points": 3,
    "stem": "密闭容器中水与饱和水蒸气在 \\(100^\\circ\\mathrm C\\)、\\(0.101\\,\\mathrm{MPa}\\) 达到平衡，每克蒸气占 \\(1670\\,\\mathrm{cm^3}\\)。取 \\(M=18\\,\\mathrm{g/mol}\\)、\\(N_A=6.022\\times10^{23}\\,\\mathrm{mol^{-1}}\\)、\\(R=8.31\\,\\mathrm{J/(mol\\,K)}\\)。每立方厘米蒸气的分子数，以及每秒碰到每平方厘米水面的分子数，依次约为多少？按理想气体的麦克斯韦分布计算。",
    "options": [
      "\\(2.0\\times10^{19}\\,\\mathrm{cm^{-3}};\\quad1.3\\times10^{24}\\,\\mathrm{cm^{-2}s^{-1}}\\)",
      "\\(2.0\\times10^{19}\\,\\mathrm{cm^{-3}};\\quad3.3\\times10^{23}\\,\\mathrm{cm^{-2}s^{-1}}\\)",
      "\\(2.0\\times10^{22}\\,\\mathrm{cm^{-3}};\\quad3.3\\times10^{23}\\,\\mathrm{cm^{-2}s^{-1}}\\)",
      "\\(2.0\\times10^{19}\\,\\mathrm{cm^{-3}};\\quad3.3\\times10^{21}\\,\\mathrm{cm^{-2}s^{-1}}\\)"
    ],
    "answer": [
      1
    ],
    "explanation": "按题给比容求数密度：\\(n=N_A/(18\\times1670)=2.00\\times10^{19}\\,\\mathrm{cm^{-3}}\\)。平均速率 \\(\\bar v=\\sqrt{8RT/(\\pi M)}\\simeq662\\,\\mathrm{m/s}=6.62\\times10^4\\,\\mathrm{cm/s}\\)。碰壁通量 \\(J=n\\bar v/4\\simeq3.3\\times10^{23}\\,\\mathrm{cm^{-2}s^{-1}}\\)。题给压强和比容均为近似数，本计算按给定比容取数密度。平衡只说明凝结、蒸发通量相等，并不意味着二者为零；若像原题第(3)问那样假定撞击者全凝结，蒸发数通量也等于此值。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第4章习题4-19 · 印刷110页（PDF第124页）",
    "bookSource": {
      "book": "chang",
      "chapter": 4,
      "exercise": "4-19",
      "page": 110,
      "pdfPage": 124
    },
    "conversion": "合并原题第(1)、(2)问；删去这两问不使用的汽化热数据；解析联系原第(3)问的通量平衡。"
  },
  {
    "id": "bk-chang-4-38",
    "family": "bk-chang-4-38",
    "type": "single",
    "points": 3,
    "stem": "容器一面为多孔膜，气体可逸出到始终保持真空的大容器。室温纯氦气初压为 \\(p_0\\)，1小时后变为 \\(p_0/2\\)。改在同一容器中装入同温、初始总压同为 \\(p_0\\) 的氦氖理想混合气体，两者初始质量相等。设 \\(r=M_{\\rm He}/M_{\\rm Ne}\\)。在温度保持不变、膜孔处于分子流条件下，1小时后 \\(N_{\\rm He}/N_{\\rm Ne}\\) 是多少？",
    "options": [
      "\\(\\dfrac1r\\)",
      "\\(r\\,2^{\\sqrt r-1}\\)",
      "\\(\\dfrac1r\\,2^{\\sqrt r-1}\\)",
      "\\(\\dfrac1r\\,2^{1-\\sqrt r}\\)"
    ],
    "answer": [
      2
    ],
    "explanation": "逸出满足 \\(\\mathrm dN_i/\\mathrm dt=-K_iN_i\\)，且 \\(K_i=S\\bar v_i/(4V)\\propto1/\\sqrt{M_i}\\)。由纯氦的半衰过程，1小时对应 \\(K_{\\rm He}t=\\ln2\\)，所以 \\(N_{\\rm He}(t)=N_{\\rm He,0}/2\\)。氖的 \\(K_{\\rm Ne}=K_{\\rm He}\\sqrt r\\)，故 \\(N_{\\rm Ne}(t)=N_{\\rm Ne,0}2^{-\\sqrt r}\\)。初始质量相等意味着 \\(N_{\\rm He,0}/N_{\\rm Ne,0}=M_{\\rm Ne}/M_{\\rm He}=1/r\\)，合并即得答案。轻组分逸出更快，末态氦/氖数目比小于初态的 \\(1/r\\)。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第4章习题4-38 · 印刷112页（PDF第126页）",
    "bookSource": {
      "book": "chang",
      "chapter": 4,
      "exercise": "4-38",
      "page": 112,
      "pdfPage": 126
    },
    "conversion": "原题直接转单选；把原章逸出计算所需的恒温、分子流近似明确写出。"
  },
  {
    "id": "bk-chang-4-50",
    "family": "bk-chang-4-50",
    "type": "single",
    "points": 2,
    "stem": "某气体分子由4个原子组成，原子位于正四面体的4个顶点。其平动、转动、振动的机械自由度依次是多少？若这些运动均已充分激发，其定容摩尔热容为多少？",
    "options": [
      "\\(3,\\ 2,\\ 7;\\quad C_{V,m}=\\dfrac{19}{2}R\\)",
      "\\(3,\\ 3,\\ 6;\\quad C_{V,m}=6R\\)",
      "\\(3,\\ 3,\\ 3;\\quad C_{V,m}=6R\\)",
      "\\(3,\\ 3,\\ 6;\\quad C_{V,m}=9R\\)"
    ],
    "answer": [
      3
    ],
    "explanation": "4原子分子的坐标自由度总数为 \\(3s=12\\)。正四面体构型是非线性分子，整体平动、转动各占3个，故振动正常模数为 \\(3s-6=6\\)。平动与转动每个自由度平均贡献 \\(k_BT/2\\)，每个充分激发的谐振动模同时有动能和势能，合计贡献 \\(k_BT\\)。因此每摩尔内能 \\(U_m=(3/2+3/2+6)RT=9RT\\)，\\(C_{V,m}=9R\\)。低温时振动可能冻结，此时不能套用全激发热容。",
    "source": "教材原题转换 · 常树人《热学》第二版 · 第4章习题4-50 · 印刷113页（PDF第127页）",
    "bookSource": {
      "book": "chang",
      "chapter": 4,
      "exercise": "4-50",
      "page": 113,
      "pdfPage": 127
    },
    "conversion": "合并原题机械自由度与全激发热容两问，保留全部运动充分激发的条件。"
  }
]);
window.HEAT_BOOK_TOPICS = Object.assign(window.HEAT_BOOK_TOPICS || {}, {
  "bk-chang-1-1": "statistics",
  "bk-chang-1-2": "statistics",
  "bk-chang-1-3": "statistics",
  "bk-chang-1-4": "statistics",
  "bk-chang-1-5": "statistics",
  "bk-chang-1-6": "statistics",
  "bk-chang-1-7": "statistics",
  "bk-chang-1-8": "statistics",
  "bk-chang-1-11": "statistics",
  "bk-chang-1-12": "statistics",
  "bk-chang-2-4": "foundations",
  "bk-chang-2-5": "foundations",
  "bk-chang-2-6": "foundations",
  "bk-chang-2-7": "foundations",
  "bk-chang-2-9": "foundations",
  "bk-chang-2-10": "foundations",
  "bk-chang-2-22": "foundations",
  "bk-chang-2-37": "foundations",
  "bk-chang-3-3": "statistics",
  "bk-chang-3-4": "statistics",
  "bk-chang-3-8": "real-gas",
  "bk-chang-3-11": "statistics",
  "bk-chang-3-12": "statistics",
  "bk-chang-3-15": "statistics",
  "bk-chang-3-20": "statistics",
  "bk-chang-3-21": "statistics",
  "bk-chang-4-4": "statistics",
  "bk-chang-4-7": "statistics",
  "bk-chang-4-15": "statistics",
  "bk-chang-4-19": "statistics",
  "bk-chang-4-38": "statistics",
  "bk-chang-4-50": "statistics"
});
