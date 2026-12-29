'use strict';

// Only authored literals enter the drawings. The caller's role is ranking metadata.
function examples(role='方法'){
  const rows=[],images=new Map();
  const path=(d,color,width=4,fill='none')=>
    `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="${fill}"/>`;
  const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const box=(x,y,w,h,color,r=0)=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
  const label=(x,y,text,size=23,color='currentColor')=>
    `<text x="${x}" y="${y+size*.34}" fill="${color}" font-size="${size}">${text}</text>`;
  const arrow=d=>`<path d="${d}" stroke="currentColor" stroke-width="3" marker-end="url(#tip)" fill="none"/>`;
  const each=(items,draw)=>items.map(draw).join('');
  function add(key,title,layout,operation,tags,caption,palette,draw,font='Arial'){
    const id='guide-'+key;
    const colors=palette.split(' ').map(hex=>'#'+hex);
    const [ink,main,accent,pale,paper]=colors;
    const body=draw(main,accent,pale,ink,paper);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="360" viewBox="0 0 720 360"
      color="${ink}" font-family="${font}, sans-serif" text-anchor="middle" stroke-linejoin="round" stroke-linecap="round">
      <title>${title}</title><defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5"
        markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${ink}"/></marker></defs>
      ${box(0,0,720,360,paper)}${body}</svg>`;
    images.set(id,'data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64'));
    rows.push({id,title,role,layout,operation,source:'',topics:tags.split(' '),caption,font,colors:colors.join(' ')});
  }

  const locate='获取与定位';
  add('patch','从全景定位局部纹理','层级',locate,'视觉 局部 放大',
    '框出山坡的一块区域，用两条引线连接放大后的等高线。','203B36 39826E CA5128 C3E2D0 FBF9EC',
    (a,b,c,ink,paper)=>
      box(40,65,334,210,c)+path('M40 217L127 92L205 194L257 142L374 259V275H40Z','none',0,a)+
      path('M40 250L149 176L212 232L287 201L374 233V275H40Z','none',0,ink)+
      path('M184 162L468 58M184 216L468 282',b,2)+path('M130 162H184V216H130Z',b,5)+
      box(468,58,218,224,a)+each([0,1,2,3,4],i=>path(`M470 ${125+i*38}q80 -110 214 -19`,i===2?b:paper,4))+
      label(207,311,'山地全景')+label(577,311,'局部地形'));

  const neighbors=[[29,30],[-32,-42],[62,-23],[23,131],[-119,69],[110,-95],[-96,-110],[150,56]];
  add('nearest','按距离检索最近邻','对照',locate,'近邻 检索 散点图',
    '查询点周围的圆对应右边的入选距离范围。','202840 365CC0 DE6B2A DDE8FE FFFFFF',
    (a,b,c)=>dot(185,180,85,c)+
      each(neighbors,([x,y],i)=>
        (i<3?path(`M185 180l${x} ${y}`,a,2):'')+dot(185+x,180+y,10,i<3?a:'currentColor'))+
      dot(185,180,13,b)+label(185,48,'查询点 Q')+path('M185 70V161',b,2)+
      box(435,77,123,210,c,6)+each(neighbors,([x,y],i)=>box(435,84+26*i,1.45*Math.hypot(x,y),12,i<3?a:b,6))+
      label(535,47,'距离排序')+label(535,316,'保留最近三项'));

  add('window','在连续信号中截取事件','分阶段',locate,'时间序列 信号 检测',
    '竖线标记事件起止，括号覆盖要提取的整段波形。','E2F8FA 50DDCC F7B74A 20475A 10273B',
    (a,b,c)=>box(239,67,221,211,c)+
      each([96,180,264],y=>path('M46 '+y+'h628',c,2))+
      path('M46 180l34 -5 22 9 34 -14 42 14 41 -4 26 -12 18 61 31 -126 34 142 27 -153 29 115 23 -58 29 37 37 -9 56 8 45 -11 30 7 70 -1',a,5)+
      path('M239 67V285H460V67',b,3)+label(350,315,'事件窗口',22,b)+label(105,50,'采样信号'));

  add('index','沿索引逐级查找段落','层级',locate,'文档 检索 索引 树',
    '加粗的路径从文档经过第二章，到达含有答案的段落。','423331 784A42 DA7227 EADBCA FFFBF3',
    (a,b,c,ink,paper)=>path('M145 180H217V78H308M217 180V282H308M371 180H452V86H535M452 180V274H535',a,3)+
      path('M145 180H452V274H540',b,8)+dot(111,180,55,a)+label(111,180,'文档',24,paper)+
      each(['I','II','III'],(n,i)=>dot(339,78+i*102,36,i===1?b:c)+label(339,78+i*102,n,27))+
      each(['背景','设定','证据'],(n,i)=>box(535,57+i*94,135,58,i===2?a:c,5)+label(602,86+i*94,n,23,i===2?paper:ink)),'Georgia');

  const compose='拆分与组合';
  add('channels','合并图像和声音线索','并行分支',compose,'多模态 融合 音频 视觉',
    '两路输入分别编码，交错的色条保留各自的来源。','172D4C 2776A8 CB506B E0ECF6 F8FBFC',
    (a,b,c)=>box(49,50,135,90,c,8)+dot(150,75,12,b)+path('M53 132L94 81L127 117L143 99L180 132Z',a,2,a)+
      each([13,20,41,22,14,30,17,11],(h,i)=>box(49+i*18,264-h,10,h*2,b,5))+
      each([a,b],(color,i)=>arrow(`M205 ${95+i*169}h76`)+
        each([0,1,2,3],j=>box(302+j*24,61+i*169,17,68,color,4)))+
      arrow('M417 95Q483 95 503 157')+arrow('M417 264Q483 264 503 201')+
      each([a,b,a,b,a,b,a,b],(color,i)=>box(530+i*19,128,14,104,color,4))+label(602,271,'联合表示'));

  add('tiles','把图像切成等大图块','矩阵',compose,'图像 分块 视觉 编码',
    '右侧把四个图块拉开，仍保留原图中的相对位置。','262539 7753B8 E8932C E0DCF4 FFFFFF',
    (a,b,c,ink)=>each([0,1],side=>each([0,1,2,3],i=>{
      const x=64+side*352+(i%2)*(108+side*19),y=53+Math.floor(i/2)*(108+side*19);
      return box(x,y,108,108,[c,a,b,ink][i])+path(`M${x} ${y+108}l108 -108v108Z`,'none',0,[a,b,ink,c][i]);
    }))+arrow('M310 165H383')+label(172,316,'原图')+label(533,316,'2 × 2 图块'));

  add('parts','把章节拆成不同篇幅的段落','层级',compose,'文档 分解 分段',
    '下层宽度之和等于上层宽度，展示两章各自的段落占比。','342336 814563 CD705A F6DACA FFF9F3',
    (a,b,c,ink,paper)=>box(50,53,620,71,ink)+label(360,88,'全文',26,paper)+
      box(50,134,370,71,a)+label(235,170,'第一章',24,paper)+box(430,134,240,71,b)+label(550,170,'第二章')+
      each([[50,152],[206,104],[314,106],[430,90],[524,146]],([x,w],i)=>box(x,215,w,70,c)+label(x+w/2,250,'P'+(i+1))),'Georgia');

  add('votes','按多数票合并独立判断','并行分支',compose,'多智能体 投票 聚合',
    '三个判断分别流向两个选项，票数直接写在汇合点。','0B3939 127769 DF8963 D6EDE5 FFFFFF',
    (a,b,c,ink,paper)=>path('M175 68C344 68 290 194 497 194M175 180C343 180 300 194 497 194',a,15)+
      path('M175 292C389 292 328 68 497 68',b,10)+
      each(['A','B','C'],(n,i)=>box(53,37+i*112,122,62,c,31)+label(114,68+i*112,'评审 '+n))+
      dot(548,68,45,b)+label(548,68,'1 票')+dot(548,194,69,a)+label(548,194,'2 票',28,paper)+
      label(651,68,'乙')+label(651,194,'甲')+label(548,310,'甲胜出'));

  const select='比较与选择';
  add('cutoff','按分数阈值保留候选','对照',select,'筛选 阈值 排序',
    '水平线表示门槛，达到门槛的柱子统一着色。','13304A 006E70 C85135 BCCBD1 FFFDF8',
    (a,b,c)=>each([15,35,45,65,80,90],(n,i)=>
      box(136+i*90,275-2.25*n,60,2.25*n,n>=60?a:c,3)+label(166+i*90,305,n))+
      path('M105 140H668',b,3)+label(64,140,'60',26,b)+label(229,62,'分数门槛',24)+path('M229 87V140',b,2));

  add('route','绕过障碍重新规划路线','对照',select,'导航 规划 机器人',
    '直行路线被障碍截断，折线路径从上方绕行。','F6F7ED 90DC9F FF977B 365558 17373A',
    (a,b,c)=>each([0,1,2,3,4],i=>path(`M78 ${75+i*50}H638`,c,2))+
      each([0,1,2,3,4,5,6,7],i=>path(`M${78+i*80} 75V275`,c,2))+
      box(257,114,199,126,c,8)+label(357,177,'障碍')+path('M78 175H232M217 160l30 30m0 -30l-30 30',b,6)+
      path('M78 175H158V75H558V175H638',a,7)+dot(78,175,14,a)+dot(638,175,14,a)+
      label(78,222,'起点')+label(638,222,'终点')+label(358,314,'可行路径',25,a));

  add('branch','依据置信度决定是否复核','并行分支',select,'分类 决策 人工复核',
    '菱形表示条件，两个互斥出口标明各自的触发范围。','242941 4848A6 E59F40 E5E8FF FCFCFF',
    (a,b,c,ink,paper)=>path('M41 180L182 65L323 180L182 295Z',a,3,c)+label(182,180,'置信度',26)+
      arrow('M323 180H361V88H511')+arrow('M361 180V272H511')+
      label(435,60,'≥ 0.9')+label(435,244,'低于 0.9')+
      box(526,53,156,70,a,35)+label(604,88,'通过',24,paper)+box(526,237,156,70,b,35)+label(604,272,'人工复核'));

  add('tradeoff','在时限内选择最高分方案','矩阵',select,'权衡 质量 时延 散点图',
    '浅色区域表示允许的耗时，在其中选取纵坐标最高的方案。','3D2431 98385C D07C1A F9EBD3 FFFFFF',
    (a,b,c)=>box(110,54,309,220,c)+arrow('M110 274V36')+arrow('M110 274H672')+
      label(62,50,'质量')+label(636,307,'耗时')+path('M419 54V274',b,3)+label(419,309,'时限')+
      each([[166,216],[239,166],[308,108],[379,159],[494,95],[569,65]],([x,y],i)=>dot(x,y,i===2?14:9,i===2?b:a))+
      label(216,79,'入选')+path('M248 80L287 101',b,3),'Georgia');

  const revise='修正与反馈';
  add('review','未通过的回答返回修改','循环',revise,'智能体 反馈 评审 迭代',
    '通过评审后向右交付，退回的意见沿下方箭头送回起点。','202B46 235DAC B84438 E0ECFF FFFFFF',
    (a,b,c,ink,paper)=>box(54,81,154,76,c,14)+label(131,119,'起草')+arrow('M222 119H296')+
      dot(364,119,54,a)+label(364,119,'评审',24,paper)+arrow('M431 119H503')+label(468,80,'通过')+
      box(518,81,154,76,c,14)+label(595,119,'交付')+arrow('M364 186V258H131V171')+label(248,297,'按意见修改',24,b));

  add('shift','估计并校正位置偏差','对照',revise,'定位 配准 校正',
    '空心圆标出目标，向量显示左侧点群需要平移的方向。','24383E 237688 D85838 CDE3E8 F7FAF7',
    (a,b,c,ink,paper)=>each([0,1],side=>{
      const x=180+side*345;
      return dot(x,165,121,c)+each([[-62,29],[0,-61],[43,38],[3,-2]],([dx,dy])=>
        dot(x+dx,165+dy,17,a)+dot(x+dx,165+dy,13,paper)+
        dot(x+dx+(side?0:39),165+dy-(side?0:25),9,b))+
        label(x,315,side?'位置对齐':'初始偏差');
    })+arrow('M175 226L136 251'));

  add('iterate','沿误差曲面逐步更新','循环',revise,'优化 迭代 梯度',
    '连续采样点沿曲面向低处移动，点间距逐渐缩小。','29213E 5837A4 DC6B30 DCD5F3 FBF9FF',
    (a,b,c,ink,paper)=>path('M48 53Q268 371 509 236Q613 177 673 54V300H48Z','none',0,c)+
      path('M48 53Q268 371 509 236Q613 177 673 54',a,5)+
      each([[48,53],[159.31,183.69],[273.25,257.75],[342.87,274.815],[389.89,275.63]],([x,y])=>
        dot(x,y,12,paper)+dot(x,y,9,b))+label(163,48,'初始值')+label(428,126,'更新方向')+
      arrow('M267 159Q321 206 374 209'),'Georgia');

  add('cache','缓存缺失后回填结果','循环',revise,'记忆 检索 缓存',
    '命中时直接返回，未命中时检索并把结果写回缓存。','193E30 337459 C57825 DEF0D8 FFFDF2',
    (a,b,c,ink,paper)=>box(60,68,185,77,a,38)+label(152,106,'查缓存',24,paper)+
      arrow('M257 106H467')+label(361,72,'命中')+box(480,68,176,77,c,38)+label(568,106,'返回')+
      arrow('M152 159V274H278')+label(91,211,'缺失')+box(291,242,137,64,b,10)+label(359,274,'检索')+
      arrow('M441 274H568V159')+arrow('M359 230V182H220V154')+label(289,210,'回填',21));

  const verify='验证与解释';
  add('ablation','移除一个模块再比较','对照',verify,'消融 实验 对照',
    '两行对齐并固定输入输出，仅在下方旁路中间模块。','203044 1D5C84 BF5230 DAE6F0 FFFFFD',
    (a,b,c,ink,paper)=>each([0,1],i=>{
      const y=101+i*157;
      return label(87,y,i?'去掉 B':'完整')+arrow(`M181 ${y}H519`)+
        each(['A','B','C'],(n,j)=>{
          const x=207+j*129;
          return i&&j===1?label(x,y+40,'旁路',21,b):
            box(x-39,y-39,78,78,j===1?b:a,8)+label(x,y,n,26,paper);
        })+box(539,y-33,128,66,c,33)+label(603,y,i?'76 分':'84 分');
    }));

  add('confusion','区分漏报与误报','矩阵',verify,'混淆矩阵 实验 分类',
    '按真实类别读行，按预测类别读列，错误集中在副对角线。','263A43 26675B A64045 F9E2D8 FFFAF6',
    (a,b,c,ink,paper)=>each(['预测为正','预测为负'],(n,i)=>label(314+i*198,53,n))+
      each(['实际为正','实际为负'],(n,i)=>label(132,137+i*110,n))+
      each(['正确   42','漏报   8','误报   3','正确   47'],(n,i)=>{
        const x=219+(i%2)*198,y=85+Math.floor(i/2)*110,ok=i===0||i===3;
        return box(x,y,190,103,ok?a:c,5)+label(x+95,y+52,n,24,ok?paper:b);
      }));

  add('range','比较估计值的不确定性','对照',verify,'区间 实验 不确定性',
    '用点表示估计值，横线表示区间，观察区间是否跨过零。','2C2838 66468F BE5627 DFD9E5 FFFFFF',
    (a,b,c)=>path('M362 50V282M150 282H650',c,3)+label(362,313,'0')+
      each([[197,249,301],[287,370,439],[439,495,578]],([l,m,r],i)=>{
        const y=84+i*74,color=i===1?b:a;
        return label(90,y,'ABC'[i],26)+path(`M${l} ${y}H${r}M${l} ${y-10}v20M${r} ${y-10}v20`,color,4)+dot(m,y,12,color);
      })+label(550,56,'估计差值'),'Georgia');

  add('evidence','把结论追溯到证据片段','并行分支',verify,'检索增强 引用 证据 溯源',
    '两条引线分别从结论中的色块指向原文相应片段。','27383F 177777 BD4D35 D5E0DF F6FAF9',
    (a,b,c,ink,paper)=>box(48,99,247,162,paper,10)+path('M48 99H295V261H48Z',ink,2)+label(171,133,'结论')+
      box(70,168,196,9,c)+box(70,188,161,9,c)+box(70,208,192,9,c)+box(158,168,108,9,a)+box(188,208,74,9,b)+
      each([a,b],(color,i)=>{
        const y=40+i*157;
        return path(`M${266-i*4} ${173+i*40}C362 ${173+i*40} 353 ${y+70} 458 ${y+70}`,color,3)+
          box(458,y,212,122,c,5)+label(564,y+31,'原文 '+(i+1),21)+box(478,y+65,150,10,color)+box(478,y+87,111,8,ink);
      }));

  return {rows,image(id){
    if(!images.has(id))throw Error('未知参考图');
    return images.get(id);
  }};
}

module.exports={examples};
