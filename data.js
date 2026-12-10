  // 佣金資料
  // 產品代碼按推出日期編號（同類別內，越早推出數字越小）
  // 2026-12-10：新增 SV07「財富恆裕」壽險計劃 (WE)、SV09「充裕未來」計劃2 (BP2)；原 SV07–SV44 順延為 SV08、SV10–SV46
  // 2026-12-10：SV08「充裕未來」人壽保險計劃2（特級保障）改為停售（2018-03）

  const UL_REMARK = "基本計劃；佣金 = 目標保費 × 目標保費佣金率 + 超額保費 × 超額保費佣金率；目標保費可於建議書找到；保額層增加後按新保額層生效年期計算（網站未處理）；額外 10% 及繳付年期待確認";
  const SW_REMARK = "基本計劃；首年佣金受高投保年齡調整（66–80 歲遞減）；「AIA 健康系列」按未扣除優惠的毛保費計算佣金；Persistency, Persistency Bonus & Career Benefit 適用；公積金不適用（基本計劃）";
  const OP_REMARK = "基本計劃；每年續保；投保年齡 15 日–70 歲；高投保年齡調整：受保人 66–70 歲，首年至第十年佣金扣減 5 個百分點；個人續保佣金花紅適用；Extra 10% 及公積金不適用（基本計劃版本）；首年佣金調整：Group 5: Regular Premium – A&H – Medical";
  const FG_REMARK = "基本計劃；只有首年佣金 10%，其後年度不適用；受保媽媽須為「極臻•至尊」／「極臻•至尊明珠」指定計劃選項（年繳保費）的受保人，年滿 18–45 歲，懷孕期第 22 週或以上；高投保年齡調整、個人續保佣金花紅、Extra 10%、公積金、首年保費入賬及首年佣金調整均不適用；繳付方式待確認";
  const PU_REMARK = "基本計劃；投保年齡 15 日–80 歲；佣金率按投保年齡分四段（0–65、66–70、71–75、76–80）；「AIA 健康系列」按未扣除優惠的毛保費計算佣金；Persistency, Persistency Bonus & Career Benefit 適用；Extra 10% 及公積金不適用（基本計劃）";
  const CG_REMARK = "基本計劃；每年續保；投保年齡 15 日–70 歲；高投保年齡首年佣金調整：65 歲以上每歲遞減 2%（66 歲 44% 至 70 歲 36%）；「AIA 健康系列」按未扣除優惠的毛保費計算佣金；個人續保佣金花紅適用；Extra 10% 適用（基本計劃）；公積金不適用（基本計劃）；1 Case Count；首年佣金調整：Regular Premium – A&H – Medical Group 5";
  const HJ_REMARK = "基本計劃；每年續保；投保年齡 15 日–80 歲；首年佣金受高投保年齡調整（66–80 歲遞減）；第 7 年起佣金率為 10%；「AIA 健康系列」按未扣除優惠的毛保費計算佣金；Persistency, Persistency Bonus & Career Benefit 適用；Extra 10% 及公積金不適用（基本計劃）";
  const VS_REMARK = "基本計劃；投保年齡 15 日–80 歲；首年佣金受高投保年齡調整（66–80 歲遞減）；第 7 年起佣金率為 10%；「AIA 健康系列」按未扣除優惠的毛保費計算佣金；Persistency, Persistency Bonus & Career Benefit 適用；Extra 10% 及公積金不適用（基本計劃）；附加契約版本佣金率不同，網站未加入；首年佣金調整：Regular Premium – A&H – Medical Group 5；繳付年期待確認（暫填每年續保）";
  const CE_REMARK = "基本計劃；投保年齡 15 日–70 歲；高投保年齡調整：受保人 66–70 歲，首年至第十年佣金扣減 5 個百分點；Persistency, Persistency Bonus & Career Benefit 適用；Extra 10% 及公積金不適用（基本計劃版本）；首年佣金調整：Group 5: Regular Premium – A&H – Medical；繳付年期待確認（暫填每年續保）";
  const MT_REMARK = "基本計劃（危疾）；投保年齡 40–60 歲；保費繳付至受保人 85 歲（網站假設繳付年數 = 85 − 投保年齡）；High Issue Age FYC Adjustment 不適用；Persistency 適用；Extra 10% 及公積金不適用（基本計劃）；附加契約版本未加入；首年佣金調整：Group 5: Regular Premium – A&H – Medical";
  const SG_REMARK = "基本計劃（SGHP2）；投保年齡 15 天–70 歲；保費繳付年期與計劃保障期相同（網站按每年繳付計算，沒有設年齡上限）；首年佣金受高投保年齡調整（66–70 歲遞減）；第 7 年起佣金率為 10%；Persistency, Persistency Bonus & Career Benefit 適用；Extra 10% 及公積金不適用；附加契約版本（SGHR2）佣金率不同，網站未加入；首年佣金調整：Group 5: Regular Premium – A&H – Medical；推出日期待補（未填推出日期，自動編號當作最舊）";
  const EB_REMARK = "基本計劃；整付保費；投保年齡 40–75 歲；High Issue Age FYC Reduction：投保年齡 71–75 歲首年佣金為 3%；只有首年佣金；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；Production Credit：100% FYC；首年佣金調整：組別 1 Single Premium";
  const WE_REMARK = "基本計劃；整付保費；投保年齡 15 天–75 歲（年齡上限有 * 號附註，條件待確認）；佣金為整付保費之 4%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)";
  const WFS_REMARK = "基本計劃；整付保費；投保年齡 15 日–85 歲；High Issue Age FYC Reduction：投保年齡 69 歲以上每加大一歲減 0.1%，至 74 歲為 3%，其後維持 3% 至 85 歲；Persistency & Career Benefit、Extra 10% 及公積金不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)";
  const WF5_REMARK = "基本計劃；保費繳付期 5 年；投保年齡 15 日–80 歲；網站的佣金率為基本佣金與優質業務獎金合計：第 1 年 16.95% + 8.05%、第 2 年 2% + 3%、第 3–5 年 2% + 0%；High Issue Age FYC Reduction：投保年齡 69 歲以上每加大一歲減 1%，74–80 歲維持 20%（網站假設由合計 25% 扣減）；Persistency & Career Benefit 適用；Extra 10% 適用，按合計首年佣金率 25% 計算（已確認）；公積金不適用；FYP Credit：首年保費之 80%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)";
  const PL_REMARK = "基本計劃；保費繳付期 5 年（投保年齡 15 日–75 歲）或 30 年（投保年齡 15 日–55 歲）；網站的佣金率為香港區基本佣金與優質業務獎金合計（與澳門區佣金率相同）：5 年為第 1 年 16.95% + 8.05%、第 2 年 2% + 3%、第 3–5 年 2% + 0%；30 年為第 1 年 54% + 0%、第 2 年 3% + 15%、第 3–6 年 3% + 0%；30 年第 7 年起的佣金文件未列，暫作沒有；高齡投保首年佣金調整不適用；Persistency & Career Benefit 適用；Extra 10% 及公積金待確認（暫作不適用）；英文名稱待補";
  const GFS_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲減 0.1%，至 70 歲為 3%，其後維持 3% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)";
  const GF5_REMARK = "基本計劃；保費繳付期 5 年；投保年齡 15 日–75 歲；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲減 1%，70–75 歲維持 20%；Persistency & Career Benefit 適用；Extra 10% 適用；公積金不適用；附加契約的佣金網站未加入；FYP Credit：首年保費之 80%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)";
  const WG_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；佣金為整付保費之 3%；High Issue Age FYC Adjustment：受保人 65 歲以上每加大一歲減 0.1%，至 75 歲為 2%，其後維持 2% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；名稱按產品清單，佣金頁名稱為「財富源源」壽險計劃";
  const AD_REMARK = "基本計劃；保費繳付期 5 年；投保年齡 18–70 歲，上限視乎年金款項開始年齡（50 歲開始：18–45 歲；55 歲：18–50 歲；60 歲：18–55 歲；65 歲：18–60 歲；70 歲：18–65 歲；75 歲：18–70 歲），網站只檢查 18–70 歲；年金期為年金款項開始年齡起計 10 年；High Issue Age FYC Reduction 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金不適用（基本計劃）；附加契約的佣金網站未加入；Production Credit：100% FYC；首年佣金調整：組別 3 Regular Premium – 101 Linked and Traditional Savings";
  const GPS_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲減 0.1%，至 70 歲為 3%，其後維持 3% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)";
  const GPR_REMARK = "基本計劃；保費繳付期 3 年（限額發售）、5 年或 10 年；投保年齡：3 年及 5 年 15 日–75 歲，10 年 15 日–70 歲；3 年只有首年佣金 11%；10 年第 7 年起的佣金文件未列，暫作沒有；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲，3 年減 0.3%（70–75 歲維持 9.5%）、5 年減 1%（70–75 歲維持 20%）、10 年減 1%（至 70 歲 30%）；Persistency & Career Benefit 適用；Extra 10% 適用；公積金不適用；附加契約的佣金網站未加入；FYP Credit：3 年為首年保費之 40%、5 年 80%、10 年 100%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)";
  const WER_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；佣金為整付保費之 3%；High Issue Age FYC Adjustment：受保人 65 歲以上每加大一歲減 0.1%，至 75 歲為 2%，其後維持 2% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；名稱按產品清單，佣金頁名稱為「財富顯裕」壽險計劃";
  const FP_REMARK = "基本計劃；整付保費；投保年齡 15 日–70 歲；佣金為整付保費之 3.5%；High Issue Age FYC Adjustment：受保人 65 歲以上每加大一歲減 0.2%（66 歲 3.3% 至 70 歲 2.5%）；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；名稱按產品清單，佣金頁名稱為「諾享」保障計劃 2";
  const SL_REMARK = "基本計劃；保費繳付期 5 年（投保年齡 15 日–75 歲）、10 年（15 日–70 歲）或 25 年（15 日–55 歲）；5 年只有第 1–5 年佣金；10 年及 25 年文件只列到第 6 年；High Issue Age FYC Reduction 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金由第 7 年開始適用，但比率文件未列，網站未計算；附加契約的佣金網站未加入；FYP Credit：5 年為首年保費之 80%，其他 100%；首年佣金調整：組別 2 Regular Premium – Life；名稱按產品清單，佣金頁名稱為「樂怡人生」保障計劃；兩個版本（一般及週年紅利）的佣金率假設相同";
  const SES_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；High Issue Age FYC Adjustment：受保人 65 歲以上每加大一歲減 0.1%，至 75 歲為 2.5%，其後維持 2.5% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；名稱按產品清單，佣金頁名稱為「簡愛‧延續」保障計劃 5";
  const SER_REMARK = "基本計劃；保費繳付期 5 年（投保年齡 15 日–80 歲）或 10 年（15 日–75 歲）；High Issue Age FYC Adjustment：受保人 65 歲以上每加大一歲，5 年減 1%（至 75 歲 15%，其後維持 15% 至 80 歲）、10 年減 1.5%（至 75 歲 20%）；Persistency & Career Benefit 適用；Extra 10% 適用；公積金：5 年不適用，10 年由第 7 年開始適用，但比率文件未列，網站未計算；10 年文件只列到第 6 年佣金；附加契約的佣金網站未加入；FYP Credit：5 年為首年保費之 80%、10 年 100%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；名稱按產品清單，佣金頁名稱為「簡愛‧延續」保障計劃 5";
  const FL_REMARK = "基本計劃；保費繳付期 6 年（投保年齡 15 日–65 歲）、10 年（15 日–60 歲）、15 年或 20 年（15 日–55 歲）；文件只列到第 6 年佣金；High Issue Age FYC Adjustment：只適用於 6 年繳，受保人 60 歲以上每加大一歲減 1%（61 歲 24% 至 65 歲 20%）；Persistency & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約的佣金網站未加入；FYP Credit：首年保費之 100%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；名稱按產品清單，佣金頁名稱為愛無憂長享計劃 5；英文名稱待補";
  const BP_REMARK = "基本計劃；銷售地點香港／澳門；保費繳付期 5 年或 12 年（投保年齡 18–65 歲）、18 年（18–60 歲）；5 年只有第 1–5 年佣金；12 年及 18 年文件只列到第 6 年；High Issue Age FYC Reduction 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金：5 年不適用，12 年及 18 年由第 7 年開始適用，但比率文件未列，網站未計算；保費按吸煙狀況、性別、投保年齡及核保評級而定；最低保額 10,000 美元；設大額折扣（每千元保額調整）及健康生活折扣（18–40 歲每千元 0.30、40 歲以上 0.50），佣金按調整前或調整後保費計算待確認；附加契約的佣金網站未加入；FYP Credit：5 年為首年保費之 80%，12 年及 18 年 100%；首年佣金調整：組別 2 (Regular Premium – Life)；佣金頁的計劃名稱為 BP2 (EP)；同一文件的 BP2（5／10 年繳）另列為「充裕未來」計劃2；已停售，停售產品清單只列「充裕未來」計劃2 (BP2)（2016-12 至 2018-03），特級保障版本假設同日停售";
  const ALS_REMARK = "基本計劃；整付保費；投保年齡 15 日–75 歲；只有首年佣金 3.5%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；名稱按產品清單，佣金頁名稱為「裕滿人生」保障計劃 2";
  const ALR_REMARK = "基本計劃；保費繳付期 5 年（投保年齡 15 日–65 歲）、10 年或 18 年（15 日–60 歲）、25 年（15 日–55 歲）；5 年只有第 1–5 年佣金；10 年、18 年及 25 年文件只列到第 6 年；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金由第 7 年開始適用，但比率文件未列，網站未計算（5 年繳是否適用待確認）；保費按吸煙狀況、性別、投保年齡及核保評級而定；附加契約的佣金網站未加入；FYP Credit：5 年為首年保費之 80%，其他 100%；首年佣金調整：組別 2 (Regular Premium – Life)；名稱按產品清單，佣金頁名稱為「裕滿人生」保障計劃 2";
  const SIS_REMARK = "基本計劃；整付保費；投保年齡 0–80 歲；只有首年佣金 2.97%；High Issue Age FYC Reduction：受保人 65 歲以上每加大一歲減 0.1%（66 歲 2.87% 至 80 歲 1.47%），文件未列下限，網站假設一直扣減至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 Single Premium；名稱按產品清單，佣金頁名稱為「活出精彩」入息計劃（整付保費）；產品清單註明只適用於香港，文件的銷售地點為香港及澳門；推出日期按產品清單填 2013-01（整付保費版本的小冊子編號為 0513）";
  const SIR_REMARK = "基本計劃；保費繳付期 3 年（保障期 17 年）或 5 年（保障期 19 年），入息期 15 年；投保年齡 0–80 歲；3 年為第 1 年 8%、第 2–3 年 1%；5 年為第 1 年 13%、第 2–5 年 1%；High Issue Age FYC Reduction：受保人 65 歲以上每加大一歲，3 年減 0.2%（至 80 歲 5%）、5 年減 0.5%（至 80 歲 5.5%），文件未列下限，網站假設一直扣減至 80 歲；Persistency & Career Benefit 適用；Extra 10% 適用；公積金不適用；附加契約 WP、PB 跟隨基本計劃的佣金，網站未加入；FYP Credit：3 年為首年保費之 40%、5 年 80%；首年佣金調整：組別 3 Regular Premium – 101 Linked and Traditional Savings；名稱按產品清單，佣金頁名稱為「活出精彩」入息計劃；推出日期為 2013 年 1 月 18 日（按申請日期）；產品清單註明只適用於香港，文件的銷售地點為香港及澳門";
  const ST_REMARK = "基本計劃；保單貨幣美元；計劃分為 STSP8（保費繳付期 3 年，繕發年齡 0–67 歲）、STSP10（7 年，0–65 歲）及 STSP15（12 年，0–60 歲）；STSP8 為第 1 年 8%、第 2–3 年 1%；STSP10 為第 1 年 14%、第 2–6 年 1%；STSP15 為第 1 年 34%、第 2–6 年 1%；文件只列到第 6 年佣金，第 7 年起暫作沒有；文件沒有列出高齡投保首年佣金調整，暫作不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約跟隨基本計劃（PACS 除外），網站未加入；FYP Credit：STSP8 為 40% FYP，STSP10 及 STSP15 為 100% FYP；FYC Adjustment：跟隨現行做法；名稱按產品清單，文件名稱為簡易特級高息保 8 年／10 年／15 年儲蓄計劃；同一文件的特級高息保 (TSP8／TSP10／TSP15，首年 9%／16%／36%) 不在產品清單，網站未加入";
  const GY_REMARK = "基本計劃；保單貨幣美元；保費繳付期 3 年或 5 年（累積期 10 年）、8 年或 12 年（累積期 12 年）、18 年（累積期 18 年）；入息期 10 年、15 年或至 110 歲；繕發年齡 0–60 歲（入息期至 110 歲為 18–60 歲，網站只檢查 0–60 歲）；3 年為第 1 年 10%、第 2–3 年 1%；5 年為第 1 年 15%、第 2–5 年 1%；8 年為第 1 年 18%、第 2–6 年 2%；12 年為第 1 年 23.5%、第 2–6 年 2%；18 年為第 1 年 36%、第 2–6 年 3%；文件只列到第 6 年佣金，第 7 年起暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約跟隨基本計劃，網站未加入；FYP Credit：3 年為 40%、5 年 80%、8／12／18 年 100%；FYC Adjustment：跟隨現行規則；名稱按產品清單，文件名稱為「年金寶」入息計劃；推出日期按產品清單填 2007-06，文件的銷售日期為 2008 年 7 月 25 日（首個保單申請日）";
  const OY_COMMON = "10 年為第 1 年 30%、第 2 年 5%、第 3–6 年 3%；18 年為第 1 年 50%、第 2 年 10%、第 3–6 年 3%；25 年為第 1 年 54%、第 2 年 15%、第 3–6 年 3%；文件只列到第 6 年佣金，第 7 年起暫作沒有；高投保年齡之首年佣金調整不適用；個人續保佣金花紅適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約的佣金網站未加入；獲配首年保費入賬 100%；每張保單計 1 個 Life Case Count 及 1 個 A&H Rider Case Count；此產品同時列於終身壽險及儲蓄壽險清單和危疾清單，網站歸入危疾";
  const EO_REMARK = "基本計劃；危疾保障計劃（限期繳費終身壽險）；保單貨幣美元；保費繳付期 10 年（投保年齡 15 日–65 歲）、18 年（15 日–62 歲）或 25 年（15 日–55 歲）；" + OY_COMMON + "；Extra 10% 適用；FYC Adjustment：Regular Premium – Life (Group 2) 63%、Regular Premium – A&H – CI (Group 4) 37%；銷售日期 2025 年 9 月 23 日（以申請日期為準）";
  const OY_REMARK = "基本計劃；危疾保障計劃；保單貨幣美元；保費繳付期 10 年（投保年齡 15 日–65 歲）、18 年（15 日–62 歲）或 25 年（15 日–55 歲）；" + OY_COMMON + "；額外保費的佣金為 5%（所有繳付年期），網站未計算，請只輸入定期保費；Extra 10%：不選擇支付額外保費時適用，選擇支付額外保費時只適用於定期保費；FYC Adjustment：Regular Premium – Life (Group 2) 45%、Regular Premium – A&H – CI (Group 4) 55%";
  const OF_REMARK = "基本計劃；危疾保障計劃；保單貨幣美元；保費繳付期 10 年、18 年或 25 年；受保媽媽投保年齡 18–45 歲，懷孕期第 22 週或以上（網站的投保年齡請輸入受保媽媽的年齡）；佣金頁沒有分開列出，佣金率假設與「愛伴航」保險計劃2 相同；" + OY_COMMON + "；額外保費的佣金為 5%（所有繳付年期），網站未計算，請只輸入定期保費；Extra 10%：不選擇支付額外保費時適用，選擇支付額外保費時只適用於定期保費；FYC Adjustment：Regular Premium – Life (Group 2) 45%、Regular Premium – A&H – CI (Group 4) 55%";
  const AA_REMARK = "基本計劃；危疾保障計劃（限期繳費壽險）；保費繳付期 10 年（投保年齡 15 日–65 歲）、18 年（15 日–62 歲）、25 年（15 日–55 歲）或 30 年（15 日–50 歲）；所有所選保障類別的保費繳付年期必須相同；10 年為第 1 年 29%、第 2 年 5%、第 3–6 年 3%；18 年為第 1 年 50%、第 2 年 10%、第 3–6 年 3%；25 年為第 1 年 54%、第 2 年 15%、第 3–6 年 3%；30 年為第 1 年 54%、第 2 年 27%、第 3–6 年 3%；文件只列到第 6 年佣金，第 7 年起暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency Bonus & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約不適用；獲配首年保費入賬 100%；FYC Adjustment：人壽保障類別為 Regular Premium – Life (Group 2)，危疾保障類別為 Regular Premium – A&H – CI (Group 4)；每張保單計 1 個 Life Case Count 及 1 個 A&H Rider Case Count；名稱按產品清單，文件名稱為「自在自選」危疾保；銷售日期 2023 年 5 月 19 日；此產品同時列於終身壽險及儲蓄壽險清單和危疾清單，網站歸入危疾";
  const EG_REMARK = "基本計劃；危疾；每年續保，可續保至受保人 85 歲（網站假設最多繳付 85 − 投保年齡 年）；投保年齡 18–65 歲；續保保費非保證，按續保時受保人的年齡而定，網站假設每年保費不變；第 1 年 30%、第 2 年 10%、第 3 年起 5%；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10%、公積金及附加契約均不適用；獲配首年保費入賬：100% of First Year Premium；1 個 Life Case Count；FYC Adjustment：組別 4 Regular Premium – A&H – CI";
  const SC_REMARK = "基本計劃；危疾；保障至 80 歲，網站假設保費繳付至 80 歲（繳付年數 = 80 − 投保年齡）；投保年齡 15 日–65 歲；保費每五年續保時遞增，非保證，網站假設每年保費不變，第 2 年起的佣金只屬估算；第 1 年 46%、第 2 年 17%、第 3 年及以上 5%；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 不適用（基本計劃）；公積金只適用於附加契約；附加契約版本（第 3–6 年 5%，Extra 10% 跟隨基本計劃）網站未加入；保額達 250,000 美元或 1,875,000 港元／澳門幣有 20% 保費折扣，佣金按折扣前或折扣後保費計算待確認；FYP Credit：首年保費 100%；首年佣金調整：Regular Premium – A&H – CI (Group 4)；一般版與明珠版佣金率相同";
  const LU_REMARK = "基本計劃；癌症保障；保單貨幣美元；保費繳付期 18 年（投保年齡 15 日–65 歲）、25 年（15 日–55 歲）或至 65 歲（15 日–55 歲，網站假設繳付年數 = 65 − 投保年齡，按文件年齡直接計算，是否以下次生日年齡計待核對）；18 年為第 1 年 50%、第 2 年 10%、第 3–6 年 3%；25 年為第 1 年 54%、第 2 年 15%、第 3–6 年 3%；至 65 歲按投保年齡：0–45 歲 54%／15%／3%，46–55 歲首年由 52% 遞減至 29%、第 2 年由 10% 遞減至 5%；第 7 年起沒有佣金；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金由第 7 個保單年度起：第 7–10 年 3%、第 11–15 年 1.5%、其後 3%，直至保費繳付期完結，不計入佣金總額；附加契約不適用；FYP Credit：首年保費 100%；每張保單計 1 個 Life Case Count；首年佣金調整：Regular Premium – A&H – CI (Group 4) 100%；一般版與明珠版佣金率相同；舊中文名稱為「進添」癌症保障計劃；名稱按產品清單，文件名稱為「進添」計劃 – 癌症保障";
  const CC_REMARK = "基本計劃；癌症保障（傳統壽險，非分紅）；每年續保，可續保至受保人 80 歲；投保年齡 18–60 歲；貨幣港元／澳門幣；年繳或月繳；續保保費非保證，按續保時受保人的年齡而定，網站假設每年保費不變，第 2 年起的佣金只屬估算；第 1 年 22.95%、第 2 年 8.5%、第 3–6 年 10%，第 7 年起文件未列，暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10%、公積金及附加契約均不適用；FYP Credit：首年保費 100%；首年佣金調整：Regular Premium – A&H – CI (Group 4)";
  const CI_COMMON = "10 年為第 1 年 29%、第 2 年 5%、第 3–6 年 3%；18 年為第 1 年 50%、第 2 年 10%、第 3–6 年 3%；25 年為第 1 年 54%、第 2 年 15%、第 3–6 年 3%；文件只列到第 6 年佣金，第 7 年起暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約的佣金網站未加入；FYP Credit：首年保費 100%；每張保單計 1 個 Life Case Count 及 1 個 A&H Rider Case Count";
  const SEU_REMARK = "基本計劃；危疾（傳統壽險）；保費繳付期 10 年（投保年齡 15 日–65 歲）、18 年（15 日–62 歲）或 25 年（15 日–55 歲）；" + CI_COMMON + "；FYC Adjustment：Regular Premium – Life (Group 2) 44%、Regular Premium – A&H – CI (Group 4) 56%；名稱按產品清單，文件名稱為「多重智倍保」；產品清單註明只適用於香港，文件的銷售地點為香港／澳門";
  const PE_COMMON = "基本計劃；危疾（傳統壽險）；保費繳付期 10 年（投保年齡 15 日–65 歲）、18 年（15 日–62 歲）或 25 年（15 日–55 歲）；保費並非保證，但不會按年齡增加而遞增；" + CI_COMMON + "；設有大額保額保費調整及健康生活折扣，佣金按調整前或調整後保費計算待確認；文件的銷售地點為香港／澳門";
  const PCP_REMARK = PE_COMMON + "；FYC Adjustment：Regular Premium – Life (Group 2) 62%、Regular Premium – A&H – CI (Group 4) 38%；名稱按產品清單，文件名稱為「進泰安心保 2」；產品清單註明只適用於香港；同一文件的「加裕倍安保」及「加裕倍安保（加強版）」見 CI18、CI19";
  const PE_REMARK = PE_COMMON + "；FYC Adjustment：Regular Premium – Life (Group 2) 60%、Regular Premium – A&H – CI (Group 4) 40%；與「進泰安心保 2」(CI17) 同一文件；已停售，推出及停售日期按停售產品清單（2016-03 至 2018-01）";
  const PEP_REMARK = PE_COMMON + "；FYC Adjustment：Regular Premium – Life (Group 2) 56%、Regular Premium – A&H – CI (Group 4) 44%；與「進泰安心保 2」(CI17) 同一文件；已停售，推出及停售日期按停售產品清單（2016-03 至 2018-01）";
  const EM_COMMON = "基本計劃；危疾（傳統壽險）；設計劃 80 及計劃 100，兩者佣金率相同，網站合用一個代碼；保費繳付期 5 年、10 年或 15 年（投保年齡 0–65 歲）、18 年（0–62 歲）或 25 年（0–55 歲）；均衡保費，但保費率並非保證；5 年為第 1 年 20%、第 2 年 3%、第 3–5 年 3%；10 年為第 1 年 29%、第 2 年 5%、第 3–6 年 3%；15 年為第 1 年 39%、第 2 年 10%、第 3–6 年 3%；18 年為第 1 年 50%、第 2 年 10%、第 3–6 年 3%；25 年為第 1 年 54%、第 2 年 15%、第 3–6 年 3%；文件只列到第 6 年佣金，第 7 年起暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算（5 年繳是否適用待確認）；附加契約的佣金網站未加入；FYP Credit：5 年為首年保費 80%，其他 100%；每張保單計 1 個 Life Case Count 及 1 個 A&H Rider Case Count；設有大額保額保費調整及健康生活折扣，佣金按調整前或調整後保費計算待確認；產品清單註明只適用於香港，文件的銷售地點為香港及澳門";
  const ECP_REMARK = EM_COMMON + "；FYC Adjustment：計劃 80 為 Regular Premium – Life (Group 2) 78%、Regular Premium – A&H – CI (Group 4) 22%，計劃 100 為 73%、27%；名稱按產品清單，文件名稱為「泰然安心保 2」";
  const MCP_REMARK = EM_COMMON + "；FYC Adjustment：計劃 80 為 Regular Premium – Life (Group 2) 62%、Regular Premium – A&H – CI (Group 4) 38%，計劃 100 為 56%、44%；名稱按產品清單，文件名稱為「多重安心保 2」";
  const T4_COMMON = "10 年為第 1 年 29%、第 2 年 5%、第 3–6 年 3%；18 年為第 1 年 50%、第 2 年 10%、第 3–6 年 3%；25 年為第 1 年 54%、第 2 年 15%、第 3–6 年 3%；30 年為第 1 年 54%、第 2 年 27%、第 3–6 年 3%；文件只列到第 6 年佣金，第 7 年起暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency Bonus & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約的佣金網站未加入；獲配首年保費入賬 100%；每張保單計 1 個 Life Case Count 及 1 個 A&H Rider Case Count；已停售，推出及停售日期按停售產品清單";
  const T4_AGE = "保費繳付期 10 年（投保年齡 15 日–65 歲）、18 年（15 日–62 歲）、25 年（15 日–55 歲）或 30 年（15 日–50 歲）";
  const T4_FG = "保費繳付期 10 年、18 年、25 年或 30 年；受保媽媽投保年齡 18–45 歲，懷孕期第 22 週或以上（網站的投保年齡請輸入受保媽媽的年齡）";
  const OYS1_TAIL = "；FYC Adjustment：Regular Premium – Life (Group 2) 48%、Regular Premium – A&H – CI (Group 4) 52%；銷售日期 2022 年 2 月 28 日（以申請日期為準）；文件的銷售地點為香港及澳門";
  const OYS1_REMARK = "基本計劃；危疾保障計劃（限期繳費終身壽險）；" + T4_AGE + "；" + T4_COMMON + OYS1_TAIL;
  const OYS1FG_REMARK = "基本計劃；危疾保障計劃（限期繳費終身壽險）；" + T4_FG + "；佣金頁與「愛伴航」同一張表；" + T4_COMMON + OYS1_TAIL;
  const PEU3_TAIL = "；FYC Adjustment：Regular Premium – Life (Group 2) 47%、Regular Premium – A&H – CI (Group 4) 53%";
  const PEU3_REMARK = "基本計劃；危疾；計劃 100；" + T4_AGE + "；" + T4_COMMON + PEU3_TAIL;
  const PEU3FG_REMARK = "基本計劃；危疾；計劃 100；" + T4_FG + "；佣金頁與「加裕智倍保 3」同一張表；" + T4_COMMON + PEU3_TAIL;
  const CCR_REMARK = "基本計劃；危疾保障；保單貨幣美元；只在香港銷售；設精選計劃及智選計劃，危疾保障期 20 年或至 65 歲；投保年齡 0–50 歲（精選計劃保障期 20 年為 0–40 歲，網站只檢查 0–50 歲）；所得文件頁面沒有列出保費繳付年期，網站只設一個選項「定期繳付」，並假設最少繳付 6 年保費，待補；佣金率不分計劃級別及保障期：第 1 年 18%、第 2 年 5%、第 3–6 年 2%；文件只列到第 6 年佣金，第 7 年起暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency Bonus & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約跟隨各自的佣金，網站未加入；獲配首年保費入賬 100%；1 Life Case Count；FYC Adjustment：Group (4) Regular Premium – A&H Critical Illness；銷售日期 2020 年 9 月 15 日（以申請日期為準）；已停售，停售日期按停售產品清單（2021-04）";
  const SCP_REMARK = "基本計劃；危疾（傳統壽險）；保費繳付期 10 年（投保年齡 15 日–65 歲）、18 年（15 日–62 歲）或 25 年（15 日–55 歲）；" + CI_COMMON + "；FYC Adjustment：Regular Premium – Life (Group 2) 50%、Regular Premium – A&H – CI (Group 4) 50%；文件的銷售地點為香港及澳門；同一文件的「進泰附加契約」(Prime Care Rider) 網站未加入；已停售，推出及停售日期按停售產品清單（2014-04 至 2021-09）";
  const PCP1_REMARK = "基本計劃；危疾；設計劃 80 及計劃 100，兩者佣金率相同，網站合用一個代碼；保費繳付期 10 年（投保年齡 0–65 歲）、18 年（0–62 歲）或 25 年（0–55 歲）；均衡保費，但保費率並非保證；" + CI_COMMON + "；設有大額折扣（按保額調整保費）及健康生活折扣，佣金按調整前或調整後保費計算待確認；FYC Adjustment：計劃 80 為 Regular Premium – Life (Group 2) 67%、Regular Premium – A&H – CI (Group 4) 33%，計劃 100 為 62%、38%；已停售，推出及停售日期按停售產品清單（2012-08 至 2016-03）；其後的「進泰安心保 2」見 CI17";
  const EXC_REMARK = "基本計劃；危疾；設計劃 50、計劃 80 及計劃 100，文件的佣金表沒有按計劃分開，網站合用一個代碼；最低投保額 10,000 美元；保費繳付期 5 年、10 年、15 年或 18 年（投保年齡 0–60 歲）、25 年（0–55 歲）、至 55 歲（0–45 歲）或至 80 歲（0–60 歲）；至 55 歲及至 80 歲網站假設繳付年數 = 該歲數 − 投保年齡；均衡保費，但保費率並非保證；5 年為第 1 年 15%、第 2 年 3%、第 3–5 年 3%；10 年為第 1 年 29%、第 2 年 5%、第 3–6 年 3%；15 年為第 1 年 39%、第 2 年 10%、第 3–6 年 3%；18 年為第 1 年 50%、第 2 年 10%、第 3–6 年 3%；25 年及至 80 歲為第 1 年 54%、第 2 年 15%、第 3–6 年 3%；至 55 歲按投保年齡：0–35 歲 54%／15%／3%，36–45 歲首年由 52% 遞減至 29%、第 2 年由 10% 遞減至 5%；文件只列到第 6 年佣金，第 7 年起暫作沒有；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算（5 年繳是否適用待確認）；附加契約的佣金網站未加入；設有大額折扣（按保額調整保費）及健康生活折扣，佣金按調整前或調整後保費計算待確認；FYP Credit 及 FYC Adjustment 所得文件頁面未見，待補；文件的銷售地點為香港及澳門；停售產品清單的簡稱為 ex-care，文件的英文名稱為 Executive Care；已停售，推出及停售日期按停售產品清單（2009-06 至 2011-07）";
  const HG_COMMON = "投保年齡 15 日–60 歲，可續保至 69 歲（網站假設最後一次繳付保費在 69 歲，即最多繳付 70 − 投保年齡 年）；續保週期及續保保費會否調整所得文件頁面未見，網站假設每年保費不變，第 2 年起的佣金只屬估算；第 1 年 40.5%、第 2 年 18%、第 3 年及其後 30%；High Issue Age FYC Adjustment、Extra 10% 及公積金所得文件頁面沒有提及，暫作不適用，待確認；設身故體恤津貼及續保利益";
  const SHG_REMARK = "基本計劃；危疾；資料來自「特級倍康保」產品簡介內與「倍康保 39」的比較表；" + HG_COMMON + "；47 種危疾保障，另設與心臟及中風有關的危疾額外保障；最高投保額港幣／澳門幣 4,875,000 元；已停售，推出及停售日期按停售產品清單（2009-08 至 2011-07）";
  const HG39_REMARK = "基本計劃；危疾；沒有獨立的佣金文件，資料來自「特級倍康保」產品簡介內的比較表（該表列明兩者佣金相同）；" + HG_COMMON + "；39 種危疾保障；最高投保額港幣／澳門幣 2,000,000 元；已停售，推出及停售日期按停售產品清單（2004-08 至 2009-08）";
  const AO_REMARK = "基本計劃；嚴重程度健康保障；保費形式分每年續保及每 5 年續保，可續保至受保人 85 歲（網站假設最多繳付 85 − 投保年齡 年）；投保年齡 15 日–65 歲；續保保費非保證，按續保時受保人的年齡而定，網站假設每年保費不變，第 2 年起的佣金只屬估算；每年續保為第 1 年 30%、第 2 年 10%、第 3 年起 5%；每 5 年續保為第 1 年 46%、第 2 年 17%、第 3 年起 5%；High Issue Age FYC Adjustment 不適用；Persistency & Career Benefit 適用；Extra 10% 及公積金不適用（基本計劃）；附加契約版本（第 7 年起以公積金型式：第 7–10 年 5%、第 11–15 年 1.5%、第 16 年起 3%，Extra 10% 跟隨所附加之基本計劃）網站未加入；保額達 250,000 美元或 1,875,000 港元／澳門幣有 20% 大額保費折扣，佣金按折扣前或折扣後保費計算待確認；健康生活折扣不適用；FYP Credit：首年保費 100%；1 個 Life Case Count；FYC Adjustment：Regular Premium – A&H – CI (Group 4)；文件的銷售地點為香港／澳門；名稱、簡稱及推出日期按產品清單，文件名稱為「AIA 唯一摯保」系列 (AIA One Absolute Series)；文件的佣金頁沒有分開兩個系列，亦沒有分開普通版本及明珠版本，四個代碼的佣金率假設相同；英文全名待補";
  const CCP_REMARK = "基本計劃；癌症保障；「全接觸•銷售速」推廣產品；貨幣港元／澳門幣；投保年齡 18–60 歲，可續保至 69 歲（網站假設最多繳付 70 − 投保年齡 年）；保費每 5 年按受保人年齡重新釐定，網站假設每年保費不變，第 6 年起的佣金只屬估算；第 1 年 35%，其後 18%，每個五年期的第一年（第 6、11、16 年等）為 30%；Extra 10% 及公積金文件沒有提及，暫作不適用，待確認；名稱及推出日期按停售產品清單（2007-02），清單只註明已停售，沒有停售日期；同一文件的「投保易意外保障計劃」（首年 35%、續保 20%）網站未加入";
  const HG39K_REMARK = "基本計劃；危疾；意外及醫療保險部產品；保額港幣，設計劃一／二／三，佣金率相同；投保年齡 6 個月–50 歲，續保年齡至 69 歲（網站假設最多繳付 70 − 投保年齡 年）；續保保費會否調整文件頁面未見，網站假設每年保費不變，第 2 年起的佣金只屬估算；文件稱保障惠益可參考「康全保」，而「康全保」(CI04) 設 55 歲起免付保費，其間沒有佣金；本計劃是否相同文件頁面未見，如相同，網站會高估 55 歲後的佣金，待確認；第 1 年 40.5%、第 2 年 18%、第 3 年及以後 30%；Extra 10% 及公積金文件沒有提及，暫作不適用，待確認；停售產品清單分開列出康全保39 (HG39P) 與倍康保39 (HG39，見 CI07)；文件名稱為「康全保 39」危疾保障計劃；已停售，推出及停售日期按停售產品清單（2004-08 至 2005-07）";
  const H100_REMARK = "基本計劃（HWLN5）；終身住院現金保障至 100 歲；產品清單列於危疾，網站歸入危疾；保單貨幣美元；平衡保費；保費繳付期：投保年齡 5–50 歲為 20 年，51–60 歲繳付至 70 歲（網站假設繳付年數 = 70 − 投保年齡）；5–50 歲為第 1 年 46%、第 2 年 17%、第 3–6 年 5%；51–60 歲首年每加大一歲減 2%（51 歲 44% 至 60 歲 26%）；文件只列到第 6 年佣金，第 7 年起暫作沒有；Persistency & Career Benefit 適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；大額折扣、非吸煙人士優惠、健康生活折扣及附加契約均不適用；FYP Credit：首年保費 100%；FYC Adjustment：跟隨現行做法；銷售日期 2006 年 7 月 3 日（以申請日期為準）；文件的銷售地點為香港及澳門；已停售，停售日期按停售產品清單（2011-07）";
  const SCIP_REMARK = "基本計劃（SCIPNN5 非吸煙／SCIPSN5 吸煙）；危疾；計劃保障期至 80 歲；每 5 年續保一次至保障期滿（網站假設繳付年數 = 80 − 投保年齡）；非保證保費率，網站假設每年保費不變，第 2 年起的佣金只屬估算；繕發年齡 0–60 歲；貨幣美元／港元／澳門幣；第 1 年 46%、第 2 年 17%、第 3 年或以上 5%；Persistency & Career Benefit 適用；Extra 10% 及公積金不適用；附加契約跟隨基本計劃（PACS 及 GHR 除外），網站未加入；設大額折扣（保額 250,000 美元或以上），佣金按折扣前或折扣後保費計算待確認；FYP Credit：首年保費 200%；FYC Adjustment：跟隨現行規則；銷售日期 2004 年 3 月 17 日（以申請日期為準）；文件的銷售地點為香港及澳門；已停售，停售日期按停售產品清單（2011-07）；清單另有「僱員自選保險 – 萬應危疾錦囊計劃」(WSCIP)，網站未加入";
  const ROPC_REMARK = "基本計劃（計劃一 ROPC1AN5／計劃二 ROPC2AN5）；危疾；43 種危疾保障；保費繳付期 10 年，保證平衡保費；10 年保障期完結後不可續保；貨幣港幣／澳門幣；投保年齡所得文件頁面未見，網站沒有檢查年齡；第 1 年 8.1%、第 2 年 5%、第 3–6 年 2%；文件只列到第 6 年佣金，第 7 年起暫作沒有；續保率計算適用；Extra 10% 適用；公積金適用，但比率及年度文件未列，網站未計算；附加契約不適用；非吸煙人士優惠及健康生活折扣不適用；FYP Credit 及 FYC Adjustment：根據現行規則；發售日期 2003 年 12 月 15 日（以申請日期為準）；文件的銷售地點為香港及澳門；已停售，停售日期按停售產品清單（2011-08）";
  const CP_REMARK = "基本計劃（計劃一 CPIP1N5／計劃二 CPIP2N5）；產品類別為人壽保單，產品清單列於危疾；只供澳門身份證持有人申請；文件註明佣金及 FYP 於第 9 年（即新保單之首年）重新當作首年計算，網站據此假設保費繳付期為 8 年，第 9 年起請當作新保單另行計算；投保年齡所得文件頁面未見，網站沒有檢查年齡；第 1 年 54%、第 2 年 20%、第 3–6 年 5%；公積金第 7–8 年 5%，不計入佣金總額；續保率計算適用；Extra 10% 適用；附加契約不適用；FYP Credit 適用；FYC Adjustment：根據現行規則；推出日期按停售產品清單填 2003-08，文件的發售日期為 2003 年 9 月 26 日（以申請日期為準）；已停售，停售日期按停售產品清單（2006-11）";
  const HG35K_REMARK = "基本計劃；危疾；意外及醫療保險部產品；保額港幣，設計劃一／二／三，佣金率相同；定額保費，不會隨受保人年齡遞增；投保年齡 6 個月–50 歲，續保年齡至 69 歲；受保人年齡達 55 歲起免付保費並繼續享有保障至 69 歲，免付保費期間沒有佣金（網站假設繳付年數 = 55 − 投保年齡）；第 1 年 40.5%、第 2 年 18%、第 3 年及以後 30%；Extra 10% 及公積金文件沒有提及，暫作不適用，待確認；文件名稱為「康全保」危疾保障計劃，沒有註明 35；「康全保 39」文件稱其中 35 種危疾可參考「康全保」，網站據此對應停售產品清單的康全保35 (HG35P)，待確認；已停售，推出及停售日期按停售產品清單（2003-08 至 2004-09）";
  const D8_REMARK = "基本計劃；意外及醫療保險部的 PA 產品（定期壽險、意外、危疾、住院等綜合保障），產品清單列於危疾；資料來自澳門區問答篇；投保年齡 18–60 歲；保費按投保時年齡計算，8 年均衡保費（網站的保費繳付期為 8 年）；8 年後可續保，最後續保年齡 60 歲，保障至 68 歲；第 1 年 60%、第 2 年 20%、第 3–4 年 10%、第 5–8 年 5%；若第 9 年續保，佣金由首年重新開始，保費亦按屆時年齡調整，請當作新保單另行計算；Career Benefit 及 Persistency Bonus 適用；終止現有保單而購買時 FYC 會調整；Extra 10% 及公積金文件沒有提及，暫作不適用，待確認；已停售，推出及停售日期按停售產品清單（2003-03 至 2003-07）；清單另有至專8保（青少年及學生版）(D8YAS)，沒有佣金文件，網站未加入";
  const PHP_REMARK = "基本計劃（20WLHBN5）；集人壽及住院保障，產品清單列於危疾；保費繳付期 20 年；平衡保費，非保證，公司保留權利於繳付期間調整保費，網站假設每年保費不變；保障期終身；投保年齡 0–70 歲；貨幣美元／澳門幣；文件的銷售地點為澳門；第 1 年 54%、第 2 年 25%、第 3–6 年 5%；文件只列到第 6 年佣金，第 7 年起暫作沒有；計算 Persistency；Career Benefit 適用；Extra 10% 適用；公積金第 7 年起適用，但比率文件未列，網站未計算；附加契約跟隨基本計劃，網站未加入（包括瑰麗之選 PCR）；FYP Credit 及 Case Count 適用；推出日期按停售產品清單填 2001-09，文件的銷售日期為 2001 年 10 月 19 日（以申請日期為準）；已停售，停售日期按停售產品清單（2003-02）";
  const FA_REMARK = "基本計劃；保費繳付期 5 年；投保年齡 15 日–75 歲；保單貨幣美元；第 1 年 22%、第 2 年 5%、第 3–5 年 2%；文件於首年佣金旁標示的「+3%」屬公司活動獎勵，網站不計入（已確認）；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲減 1%，70–75 歲維持 17%；Persistency & Career Benefit 適用；Extra 10% 適用，按首年佣金率 22% 計算（文件有 * 號附註，條件待確認）；公積金不適用；附加契約的佣金網站未加入；FYP Credit：首年保費之 80%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；已停售，推出及停售日期按停售產品清單（2025-01 至 2025-09）";
  const APS_REMARK = "基本計劃；保障期 8 年；保費繳付期 2 年；只限年繳；投保年齡 15 日–70 歲；保單貨幣美元；年繳保費最低 4,500 美元，每保單最高 100,000 美元（每名受保人最多一份）；第 1 年 2%、第 2 年 0%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：首年保費之 30%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；已停售，推出及停售日期按停售產品清單（2024-10 至 2025-02）";
  const WE2_COMMON = "基本計劃；整付保費；投保年齡 18–75 歲（居住國家分類組別 A+／A 最高 75 歲，B／C 最高 70 歲，另視乎體檢評級，網站只檢查 18–75 歲）；保單貨幣美元；最低保額 1,000,000 美元；佣金為整付保費之 4%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)";
  const WE2R_REMARK = WE2_COMMON + "；佣金頁來自「財富恆裕 2」壽險計劃文件（霞、蔚合併版）；「霞」的英文名稱待補；已停售，推出及停售日期按停售產品清單（2023-07 至 2026-08）";
  const WE2S_REMARK = WE2_COMMON + "；佣金頁來自「財富恆裕 2 · 蔚」獨立文件；已停售，推出及停售日期按停售產品清單（2022-11 至 2026-08）";
  const GP2S_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；佣金為整付保費之 3.5%；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲減 0.1%，至 70 歲為 3%，其後維持 3% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約不適用；FYP Credit：整付保費之 15%；VIP Club 計算 10% 整付保費；首年佣金調整：組別 1 (Single Premium)；每受保人最高累計整付保費 4,000,000 美元（與「充裕未來•盈尚」及「盈御多元貨幣計劃」整付保費共用，每 6 個月重置）；貨幣：美元／港元／人民幣／澳元／加元／英鎊／歐元／新加坡元（澳門另設澳門幣）；已停售，推出及停售日期按停售產品清單（2022-10 至 2024-02），待核對";
  const GP2R_REMARK = "基本計劃；保費繳付期 3 年、5 年或 10 年（10 年繳及歐元／新加坡元按通告 A220901 新增）；投保年齡：3 年及 5 年 15 日–75 歲，10 年 15 日–70 歲；3 年只有首年佣金 11%；5 年為第 1 年 25%、第 2 年 5%、第 3–5 年 2%；10 年為第 1 年 35%、第 2 年 10%、第 3–6 年 3%，第 7 年起的佣金文件未列，暫作沒有；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲，3 年減 0.3%（70–75 歲維持 9.5%）、5 年減 1%（70–75 歲維持 20%）、10 年減 1%（至 70 歲 30%）；Persistency & Career Benefit 適用；Extra 10% 適用；公積金不適用；附加契約：WP／WPCI Pro／PB／PBCI Pro 跟隨基本計劃，Expert Term Rider／Wisdom Term Rider／HS80／HB／AI／ADD／SADD／ADB 為第 1 年 46%、第 2 年 17%、第 3–6 年 5%，其他跟隨各自的佣金，網站未加入；設大額折扣（每千元基本金額調整），請輸入折扣後實際保費，佣金按折扣前或折扣後保費計算待確認；FYP Credit：3 年為首年保費之 40%、5 年 80%、10 年 100%；VIP Club 計算保費：3 年 30%、5 年 50%、10 年 100% 年繳保費；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；已停售，推出及停售日期按停售產品清單（2022-10 至 2024-02），待核對";
  const BT_REMARK = "基本計劃；保費繳付期 2 年；只限年繳；投保年齡 15 日–70 歲；保單貨幣美元；最低基本金額 10,000 美元，每保單最高 200,000 美元（每名受保人最多兩份）；第 1 年 3.8%、第 2 年 0.1%；High Issue Age FYC Adjustment：受保人 60 歲以上，首年佣金就投保年齡每加大一歲減 0.1%（61 歲 3.7% 至 70 歲 2.8%），網站假設第 2 年佣金不受影響；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；大額折扣及健康生活折扣不適用；FYP Credit：首年保費之 30%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；銷售地點香港／澳門；PGS 22.1，小冊子編號 PTA001265.0422；已停售，推出及停售日期按停售產品清單（2022-04 至 2022-08）";
  const GP1S_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；佣金為整付保費之 3.5%；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲減 0.1%，至 75 歲為 2.5%，其後維持 2.5% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；每受保人最高累計整付保費 4,000,000 美元（與「充裕未來•盈尚」整付保費共用，每 6 個月重置）；貨幣：美元／港元／人民幣／澳元／加元（澳門另設澳門幣）；PGS 20.8，小冊子編號 PTA001236.0621；已停售，推出及停售日期按停售產品清單（2021-06 至 2022-12）";
  const GP1R_REMARK = "基本計劃；保費繳付期 5 年；年繳／半年繳／季繳／月繳；投保年齡 15 日–75 歲；第 1 年 25%、第 2 年 5%、第 3–5 年 2%；High Issue Age FYC Reduction：投保年齡 60 歲以上每加大一歲減 0.5%，至 70 歲為 20%；其後 70 歲以上每加大一歲減 1%（75 歲為 15%）；Persistency & Career Benefit 適用；Extra 10% 適用；公積金不適用；附加契約：WP／WPCI Pro／PB／PBCI Pro 跟隨基本計劃，Expert Term Rider 等為第 1 年 46%、第 2 年 17%、第 3–6 年 5%，其他跟隨各自的佣金，網站未加入；設大額折扣（於計算保費時適用），請輸入折扣後實際保費，佣金按折扣前或折扣後保費計算待確認；FYP Credit：首年保費之 80%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；已停售，推出及停售日期按停售產品清單（2021-06 至 2022-12）";
  const SLE3_CUR = "貨幣：香港為美元／港元，澳門為美元／港元／澳門幣；銷售地點香港／澳門";
  const SLE3S_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；最低整付保費 5,000 美元／37,500 港元／37,500 澳門幣；" + SLE3_CUR + "；佣金為整付保費之 3.5%；High Issue Age FYC Adjustment：受保人 65 歲以上每加大一歲減 0.1%，至 75 歲為 2.5%，其後維持 2.5% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit 及首年佣金調整所得頁面未見，待補；佣金率與「簡愛．延續」儲蓄保險計劃5 相同；已停售，推出及停售日期按停售產品清單（2020-01 至 2021-09）";
  const SLE3R_REMARK = "基本計劃；保費繳付期 5 年（投保年齡 15 日–80 歲）或 10 年（15 日–75 歲）；保證均衡保費；年繳／半年繳／季繳／月繳；最低每年保費：5 年為 1,500 美元／11,250 港元／11,250 澳門幣，10 年為 1,000 美元／7,500 港元／7,500 澳門幣；" + SLE3_CUR + "；5 年為第 1 年 25%、第 2 年 5%、第 3–5 年 2%；10 年為第 1 年 35%、第 2 年 10%、第 3–6 年 3%，第 7 年起的佣金文件未列，暫作沒有；High Issue Age FYC Adjustment：受保人 65 歲以上每加大一歲，5 年減 1%（至 75 歲 15%，其後維持 15% 至 80 歲）、10 年減 1.5%（至 75 歲 20%）；Persistency & Career Benefit 適用；Extra 10% 適用；公積金：5 年不適用，10 年由第 7 年開始適用，但比率文件未列，網站未計算；附加契約：SCIR Pro／ECIR Pro／HS80（只限澳門）／HB／AI／ADD／SADD／ADB／Expert Term／Wisdom Term／PCR Pro 為第 1 年 46%、第 2 年 17%、第 3–6 年 5%，WP／WPCI Pro／PB 等跟隨基本計劃，CEO Medical 5 等跟隨各自的佣金，網站未加入；FYP Credit 及首年佣金調整所得頁面未見，待補；佣金率與「簡愛．延續」儲蓄保險計劃5 相同；已停售，推出及停售日期按停售產品清單（2020-01 至 2021-09）";
  const FP1_REMARK = "基本計劃；整付保費；投保年齡 15 日–70 歲；最低整付保費 50,000 美元；每受保人最高累計整付保費 1,000,000 美元；保單貨幣美元；銷售地點香港／澳門；佣金為整付保費之 3.5%；High Issue Age FYC Adjustment：受保人 65 歲以上（直至最高 70 歲），首年佣金就投保年齡每加大一歲減 0.2%（66 歲 3.3% 至 70 歲 2.5%）；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；PGS 19.0，小冊子編號 PTA999931.0420；已停售，推出及停售日期按停售產品清單（2020-04 至 2022-02）";
  const IE_REMARK = "基本計劃（2XS55N5）；非分紅儲蓄計劃；保障期 5 年；保費繳付期 2 年；只限年繳；投保年齡 15 日–70 歲；保單貨幣美元；銷售地點香港及澳門；最低每年保費 4,500 美元，最高每年保費 100,000 美元（每名受保人限買一份）；第 1 年 1%、第 2 年 0%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；大額折扣及健康生活折扣不適用；FYP Credit：首年保費之 30%；VIP Club 計算 20% 年繳保費；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；銷售日期 2020 年 7 月 2 日（以申請日期為準）；英文名稱待補；已停售，推出及停售日期按停售產品清單（2020-07 至 2020-11）";
  // BP2、BP3、BPV 的 5／10 年繳共用：佣金率、高投保年齡扣減及大額折扣相同
  const BP510_COMMON = "保費繳付期 5 年（投保年齡 15 日–75 歲）或 10 年（15 日–70 歲）；保證均衡保費；年繳／半年繳／季繳／月繳；最低基本金額 20,000 美元；設大額折扣（基本金額 35,000 美元起，每千元基本金額調整 -1.00 至 -3.00），於計算保費時適用，請輸入折扣後實際保費，佣金按折扣前或折扣後保費計算待確認；5 年為第 1 年 25%、第 2 年 5%、第 3–5 年 2%；10 年為第 1 年 35%、第 2 年 10%、第 3–6 年 3%，第 7 年起的佣金文件未列，暫作沒有；High Issue Age FYC Reduction：5 年為投保年齡 60 歲以上每加大一歲減 0.5%，至 70 歲為 20%，其後 70 歲以上每加大一歲減 1%（75 歲為 15%）；10 年為投保年齡 60 歲以上每加大一歲減 0.75%（61 歲 34.25% 至 70 歲 27.5%）；Persistency & Career Benefit 適用；Extra 10% 適用；公積金：5 年不適用，10 年由第 7 年開始適用，但比率文件未列，網站未計算";
  const BPV_TAIL = "；保單貨幣美元；銷售地點香港／澳門；PGS 19.9，產品簡介編號 PTA999974.1020；已停售，推出及停售日期按停售產品清單（2020-08 至 2025-07）";
  const BPVS_REMARK = "基本計劃；整付保費；投保年齡 15 日–80 歲；最低基本金額 7,500 美元；每受保人最高累計整付保費 1,000,000 美元，限額每 6 個月重置；佣金為整付保費之 3.5%；High Issue Age FYC Reduction：投保年齡 65 歲以上每加大一歲減 0.1%，至 75 歲為 2.5%，其後維持 2.5% 至 80 歲；Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)" + BPV_TAIL;
  const BPVR_REMARK = "基本計劃；" + BP510_COMMON + "；附加契約：WP／WPCI Pro／PB／PBCI Pro 跟隨基本計劃，Expert Term Rider／Wisdom Term Rider／HS80（只限澳門）／HB／AI／ADD／SADD／ADB 為第 1 年 46%、第 2 年 17%、第 3–6 年 5%，其他跟隨各自的佣金，網站未加入；FYP Credit：5 年為首年保費之 80%、10 年 100%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)" + BPV_TAIL;
  const BP3_REMARK = "基本計劃；" + BP510_COMMON + "；保單貨幣美元；銷售地點香港／澳門；附加契約：WP／WPCI Pro／PB／PBCI Pro 跟隨基本計劃，CEO Medical 5 Rider Series 等跟隨各自的佣金，網站未加入；VIP Club 計算保費：5 年 50%、10 年 100% 年繳保費；FYP Credit 及首年佣金調整所得頁面未見，待補；已停售，推出及停售日期按停售產品清單（2018-01 至 2020-07）";
  const ADAP1_REMARK = "基本計劃；年金期 10 年；保費繳付期 5 年；保證均衡保費；年繳／半年繳／季繳／月繳；投保年齡視乎年金款項開始年齡（50 歲開始：18–40 歲；55 歲：18–45 歲；60 歲：18–50 歲；65 歲：18–55 歲；70 歲：18–60 歲），網站只檢查 18–60 歲；保單貨幣美元；只在香港銷售；最低每年保費 4,800 美元；大額折扣不適用；第 1 年 15%、第 2–5 年 1%；High Issue Age FYC Reduction 不適用；Persistency & Career Benefit 適用；Extra 10% 適用；公積金不適用；附加契約：WP／WPCI Pro 跟隨基本計劃，Expert Term Rider／Wisdom Term Rider（YRT／5RT，包括 Vitality 版本）為第 1 年 46%、第 2 年 17%、第 3–6 年 5%，網站未加入；Production Credit：100% FYC；首年佣金調整：組別 3 Regular Premium – 101 Linked and Traditional Savings；PGS 18.6，產品小冊子編號 PTA999826.1219；已停售，推出及停售日期按停售產品清單（2019-04 至 2025-01）";
  const A100_REMARK = "基本計劃（2XS54N5）；非分紅儲蓄計劃；保障期 5 年；保費繳付期 2 年；只限年繳；投保年齡 15 日–70 歲；保單貨幣美元；只在香港銷售；最低每年保費 4,500 美元，最高每年保費 100,000 美元（每名受保人限買一份）；第 1 年 1%、第 2 年 0%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；大額折扣及健康生活折扣不適用；FYP Credit：首年保費之 30%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；銷售日期 2019 年 10 月 16 日（以申請日期為準，澳門容後公佈）；PGS 18.4（只適用於 iPad 離線版），產品簡介編號 PTA999907.1019；英文名稱待補；已停售，推出及停售日期按停售產品清單（2019-10 至 2020-02）";
  const WO_REMARK = "基本計劃；整付保費；投保年齡 18–58 歲（居住國家分類組別 A+／A 最高 58 歲，B 最高 54 歲，另視乎體檢評級，網站只檢查 18–58 歲）；保費按投保年齡、性別、吸煙狀況、慣常居住地及核保級別而定；保單貨幣美元；銷售地點香港／澳門；最低保額 1,000,000 美元；佣金為整付保費之 3.7%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；PGS 18.7，產品簡介編號 PTA999911.0120；已停售，推出及停售日期按停售產品清單（2020-01 至 2022-12）";
  const WE1_REMARK = "基本計劃；整付保費；投保年齡 18–70 歲（最高投保年齡視乎體檢評級及居住國家分類組別，詳見核保規則，網站只檢查 18–70 歲）；保費按投保年齡、性別、吸煙狀況、慣常居住地及核保級別而定；保單貨幣美元；銷售地點香港／澳門；最低基本保額 3,000,000 美元；個人最高保額跟隨現行財富系列核保規則；佣金為整付保費之 3.7%；High Issue Age FYC Adjustment、Persistency & Career Benefit、Extra 10%、公積金及附加契約均不適用；FYP Credit：整付保費之 15%；首年佣金調整：組別 1 (Single Premium)；PGS 13.9，產品簡介編號 PTA999295（英）／PTA999296（繁）／PTA999297（簡）；已停售，推出及停售日期按停售產品清單（2015-12 至 2020-03）";
  const BP2R_REMARK = "基本計劃；" + BP510_COMMON + "；同一保費繳付期內保費率劃一不變；健康生活折扣不適用；保單貨幣美元；銷售地點香港／澳門；附加契約：WP／WPCI Pro／PB／PBCI Pro 跟隨「充裕未來」計劃 2 的佣金，FlexiWays Rider／CEO Medical 3 Rider Series／CEO Essence 2 Rider Series 跟隨各自的佣金，網站未加入；FYP Credit：5 年為首年保費之 80%、10 年 100%；首年佣金調整：組別 3 (Regular Premium – 101 Linked and Traditional Savings)；與「充裕未來」人壽保險計劃2（特級保障）同一文件；已停售，推出及停售日期按停售產品清單（2016-12 至 2018-03）";

  const DEF_P = [
    "ILP01\t卓耀明珠2\tTreasure Pearl 2\t投資相連\tN\t0%\t0%\t0%\t\tFYC 不包括行政費用；首年佣金調整：Group 1－整付保費\t停售\t2015-01\t2023-05\tN\t",
    "ILP02\tAIA「兩全保」保障型投資相連壽險計劃（定期保費）\tAIA 2-in-1 Protection Linked Plan (Regular Premium)\t投資相連\tN\t0%\t2.7%\t0.3%\t7\tTrailer Fee 按基本戶口價值計算；個人續保佣金花紅及續保率適用；首年佣金調整：組別2－定期保費－人壽\t現有產品\t2023-05\t\tN\t",
    "ILP03\tAIA「兩全保」保障型投資相連壽險計劃（整付保費）\tAIA 2-in-1 Protection Linked Plan (Single Premium)\t投資相連\tN\t0%\t2.7%\t0.15%\t7\tTrailer Fee 按基本戶口價值計算（Production agent）；Direct leader 另有 0.05%；首年佣金調整：組別1－整付保費\t現有產品\t2023-05\t\tN\t",
    "ILP04\t卓達智悅 2\tTreasure Master Plus 2\t投資相連\tN\t0%\t0%\t0.15%\t7\tTrailer Fee 按戶口價值計算（Production agent）；Direct leader 另有 0.05%；首年佣金調整：組別1－整付保費\t現有產品\t2023-05\t\tN\t",
    "PA01\t意安心意外保險計劃\tSecure First Accident Insurance Plan\t個人意外\tY\t10%\t0%\t0%\t\t基本計劃；保費繳付期 12 年；投保年齡 0–63；Persistency 及 Career Benefit 適用；首年佣金調整：組別(9)－Secure First\t現有產品\t2013-05\t\tN\t\t5%\t7\t12",
    "PA02\t「常伴您」保費退還意外升級保險計劃\tHere For You Refundable Accident Plus Insurance Plan\t個人意外\tY\t10%\t0%\t0%\t\t基本計劃；保費繳付期 8 年；文件的投保年齡為下次生日年齡（主要受保人及配偶 18–56 歲，子女 15 日–17 歲），網站已換算為實際年齡 0–55 歲；Persistency & Career Benefit 適用；附加契約不適用；首年佣金調整：Group 5: Regular Premium – A&H – Medical\t現有產品\t2016-04\t\tN\t\t2%\t7\t8",
    "PA03\t意安心升級意外保險計劃\tSecure First Plus Accident Insurance Plan\t個人意外\tY\t10%\t0%\t0%\t\t基本計劃；保費繳付期 12 年；投保年齡 0–63；Persistency & Career Benefit 適用；首年佣金調整：組別(9)－Secure First Plus\t現有產品\t2017-05\t\tN\t\t5%\t7\t12",
    "PA04\t盛年意家保\tSuper Adults Shield (SAS)\t個人意外\tN\t0%\t0%\t0%\t\t基本計劃；每年續保直至保障有效期完結；繕發年齡 18–65；不適用 Life Persistency，但適用於 PA persistency\t現有產品\t2017-06\t\tY\t76",
    "PA05\t童年意家保\tSuper Kids Shield (SKS)\t個人意外\tN\t0%\t0%\t0%\t\t基本計劃；每年續保直至保障有效期完結；繕發年齡 2–17；續保時受保人須為全日制學生；不適用 Life Persistency，但適用於 PA persistency\t現有產品\t2017-06\t\tY\t24",
    "PA06\t豐年意家保\tSuper Seniors Shield (SSS)\t個人意外\tN\t0%\t0%\t0%\t\t基本計劃；每年續保直至保障有效期完結；繕發年齡 50–70；不適用 Life Persistency，但適用於 PA persistency\t現有產品\t2017-06\t\tY\t80",
    "PA07\t「競跑保」\tRunner Guard\t個人意外\tN\t0%\t0%\t0%\t\t基本計劃；Persistency 不適用；不計保單數目；投保必須透過 iPoS\t現有產品\t2018-11\t\tN\t",
    "PA08\t「添意保」\tXtra Protect (XP)\t個人意外\tY\t10%\t0%\t0%\t\t基本計劃；個人續保佣金花紅適用；首年佣金調整適用\t現有產品\t2020-05\t\tY\t",
    "PA09\t「銀意保」\tSilvery Protect (SP)\t個人意外\tY\t10%\t0%\t0%\t\t基本計劃；個人續保佣金花紅適用；首年佣金調整：Group (6) Regular Premium – A&H – Accident\t現有產品\t2021-04\t\tY\t",
    "PA10\t自選人身意外保險3\tPAC Select 3\t個人意外\tN\t0%\t0%\t0%\t\t附加契約；首年佣金受高投保年齡調整（66–70 歲遞減）；個人續保佣金花紅不適用\t現有產品\t2024-01\t\tY\t",
    "UL01\t「財富相傳3」壽險計劃\tWealth Preserver 3 (WP3)\t萬用壽險\tN\t0%\t0%\t0%\t\t" + UL_REMARK + "；佣金率按 WP5／WU2 文件所述相同；投保年齡待確認\t停售\t2012-06\t2016-07\tY\t\t\t\t\t2.5%",
    "UL02\t「財富雋永」壽險計劃\tWealth Ultima (WU)\t萬用壽險\tN\t0%\t0%\t0%\t\t" + UL_REMARK + "；佣金率按 WP5／WU2 文件所述相同；投保年齡待確認\t停售\t2014-08\t2016-07\tY\t\t\t\t\t2.5%",
    "UL03\t「財富相傳」人壽保險計劃5\tWealth Preserver 5 (WP5)\t萬用壽險\tN\t0%\t0%\t0%\t\t" + UL_REMARK + "；投保年齡 18–75 歲\t現有產品\t2016-07\t\tY\t\t\t\t\t2.5%",
    "UL04\t「財富雋永」人壽保險計劃2\tWealth Ultima 2 (WU2)\t萬用壽險\tN\t0%\t0%\t0%\t\t" + UL_REMARK + "；投保年齡 18–75 歲\t現有產品\t2016-07\t\tY\t\t\t\t\t2.5%",
    "MD01\t特級「健康之寶」2\tSGHP2\t醫療\tN\t0%\t0%\t0%\t\t" + SG_REMARK + "\t現有產品\t\t\tY\t",
    "MD02\t「常伴您」保費退還住院現金保險計劃\tHere For You Refundable Hospital Cash (ROPHC)\t醫療\tY\t10%\t0%\t0%\t\t基本計劃；保單年期及保費繳付期 10 年；投保年齡：主要受保人及配偶計劃一／二／三 18–60 歲、計劃四 18–50 歲，子女（計劃一）5–17 歲，網站照文件數字填 5–60 歲，未換算；配偶可享 85 折優惠；High Issue Age FYC Reduction 不適用；Persistency & Career Benefit 適用；附加契約不適用；首年佣金調整：Group 5: Regular Premium – A&H – Medical\t現有產品\t2015-05\t\tN\t\t2%\t7\t10",
    "MD03\t「都市三保」醫療危疾保障計劃\tMT\t醫療\tN\t0%\t0%\t0%\t\t" + MT_REMARK + "\t現有產品\t2017-09\t\tY\t85",
    "MD04\t「都市三保明珠」醫療危疾保障計劃\tMTP\t醫療\tN\t0%\t0%\t0%\t\t" + MT_REMARK + "\t現有產品\t2017-09\t\tY\t85",
    "MD05\t至尊醫療計劃5\tCEO5\t醫療\tN\t0%\t0%\t0%\t\t" + CE_REMARK + "\t現有產品\t2017-10\t\tY\t",
    "MD06\t至尊明珠醫療計劃5\tCEOP5\t醫療\tN\t0%\t0%\t0%\t\t" + CE_REMARK + "\t現有產品\t2017-10\t\tY\t",
    "MD07\t[友扣稅] AIA自願醫保靈活計劃\tAVF\t醫療\tN\t0%\t0%\t0%\t\t" + VS_REMARK + "\t現有產品\t2019-04\t\tY\t",
    "MD08\t[友扣稅] AIA自願醫保標準計劃\tAVS\t醫療\tN\t0%\t0%\t0%\t\t" + VS_REMARK + "\t現有產品\t2019-04\t\tY\t",
    "MD09\t「全程守護健康保」\tHJG\t醫療\tN\t0%\t0%\t0%\t\t" + HJ_REMARK + "\t現有產品\t2022-01\t\tY\t",
    "MD10\t癌症全方位保障3\tCancer Guardian 3 (CG3)\t醫療\tY\t10%\t0%\t0%\t\t" + CG_REMARK + "\t現有產品\t2022-10\t\tY\t",
    "MD11\t癌症全方位明珠保障3\tCancer Guardian Pearl 3 (CGP3)\t醫療\tY\t10%\t0%\t0%\t\t" + CG_REMARK + "\t現有產品\t2022-10\t\tY\t",
    "MD12\t[友扣稅] AIA自願醫保尊耀計劃\tAIA Voluntary Health Insurance Privilege Ultra Scheme (AVPU)\t醫療\tN\t0%\t0%\t0%\t\t" + PU_REMARK + "；繳付年期待確認（暫填每年續保）\t現有產品\t2024-04\t\tY\t",
    "MD13\t「大灣醫薈通」門診計劃\tGBAOP\t醫療\tN\t0%\t0%\t0%\t\t基本計劃；每年續保；投保年齡 15 日–75 歲；「AIA 健康系列」按未扣除優惠的毛保費計算佣金；高投保年齡首年佣金調整、個人續保佣金花紅、Extra 10% 及公積金均不適用（基本計劃）；首年佣金調整：Group 10 Regular Premium – A&H – Outpatient\t現有產品\t2024-04\t\tY\t",
    "MD14\t「尊耀明珠」醫療計劃\tPrivilege Ultra Pearl Medical Plan (PUP)\t醫療\tN\t0%\t0%\t0%\t\t" + PU_REMARK + "；每年續保；首年佣金調整：Regular Premium – A&H – Medical Group 5\t現有產品\t2024-04\t\tY\t",
    "MD15\t極臻•至尊醫療計劃\tOptimaCEO Medical Plan (OPCEO)\t醫療\tN\t0%\t0%\t0%\t\t" + OP_REMARK + "；牙科惠益只接受投保至 65 歲\t現有產品\t2024-11\t\tY\t",
    "MD16\t極臻•至尊醫療計劃 — 首護摯寶\tOPCEOFG\t醫療\tN\t0%\t0%\t0%\t\t" + FG_REMARK + "\t現有產品\t2024-11\t\tN\t",
    "MD17\t極臻•至尊明珠醫療計劃\tOptimaCEO Pearl Medical Plan (OPCEOP)\t醫療\tN\t0%\t0%\t0%\t\t" + OP_REMARK + "\t現有產品\t2024-11\t\tY\t",
    "MD18\t極臻•至尊明珠醫療計劃 — 首護摯寶\tOPCEOPFG\t醫療\tN\t0%\t0%\t0%\t\t" + FG_REMARK + "\t現有產品\t2024-11\t\tN\t",
    "MD19\t[友扣稅] AIA自願醫保睿選計劃\tAIA Voluntary Health Insurance SelectWise Scheme (AVSW)\t醫療\tN\t0%\t0%\t0%\t\t" + SW_REMARK + "\t現有產品\t2025-10\t\tY\t",
    "MD20\t「睿選明珠」醫療計劃\tSelectWise Pearl Medical Plan (SWP)\t醫療\tN\t0%\t0%\t0%\t\t" + SW_REMARK + "\t現有產品\t2025-10\t\tY\t",
    "MD21\t「啟護您」–癌症藥物保障\tFS\t醫療\tY\t10%\t0%\t0%\t\t基本計劃；保費繳付期：每年續保；投保年齡 15 日–75 歲；高投保年齡首年佣金調整：65 歲以上每歲遞減 2%（66 歲 44% 至 75 歲 26%）；「AIA 健康系列」按未扣除優惠的毛保費計算佣金；個人續保佣金花紅適用；公積金不適用；首年佣金調整：Group 5: Regular Premium – A&H – Medical\t現有產品\t2026-10\t\tY\t",
    "SV01\t「年金寶」入息保險計劃\tGYIP\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + GY_REMARK + "\t現有產品\t2007-06\t\tN\t",
    "SV02\t簡易特級高息儲蓄保險計劃\tSpecial Target Saver Plus 8/10/15 (STSP)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + ST_REMARK + "\t現有產品\t2009-03\t\tN\t",
    "SV03\t「活出精彩」入息保險計劃（整付保費）\tSpring Income Plan (SIP) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + SIS_REMARK + "\t現有產品\t2013-01\t\tN\t",
    "SV04\t「活出精彩」入息保險計劃（3／5 年繳）\tSpring Income Plan (SIP) – 3/5 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + SIR_REMARK + "\t現有產品\t2013-01\t\tN\t",
    "SV05\t「裕滿人生」保險計劃2（整付保費）\tAdmire Life 2 (AL2) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + ALS_REMARK + "\t現有產品\t2013-12\t\tN\t",
    "SV06\t「裕滿人生」保險計劃2（5／10／18／25 年繳）\tAdmire Life 2 (AL2) – 5/10/18/25 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + ALR_REMARK + "\t現有產品\t2013-12\t\tN\t",
    "SV07\t「財富恆裕」壽險計劃\tWealth Elite (WE)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WE1_REMARK + "\t停售\t2015-12\t2020-03\tN\t",
    "SV08\t「充裕未來」人壽保險計劃2（特級保障）\tBonus Power Plan 2 – BP2 (EP) (BPEP2)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + BP_REMARK + "\t停售\t2016-12\t2018-03\tN\t",
    "SV09\t「充裕未來」計劃2\tBonus Power Plan 2 (BP2)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + BP2R_REMARK + "\t停售\t2016-12\t2018-03\tN\t",
    "SV10\t「充裕未來」計劃3\tBonus Power Plan 3 (BP3)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + BP3_REMARK + "\t停售\t2018-01\t2020-07\tN\t",
    "SV11\t[友扣稅] AIA延期年金計劃\tAIA Deferred Annuity Plan (ADAP)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + ADAP1_REMARK + "\t停售\t2019-04\t2025-01\tN\t",
    "SV12\t愛無憂長享儲蓄保險計劃5\tFLCP5\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + FL_REMARK + "\t現有產品\t2019-06\t\tN\t",
    "SV13\tAIA 100 儲蓄計劃\t\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + A100_REMARK + "\t停售\t2019-10\t2020-02\tN\t",
    "SV14\t「簡愛．延續」保障計劃3（整付保費）\tSimply Love Encore 3 (SLE3) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + SLE3S_REMARK + "\t停售\t2020-01\t2021-09\tN\t",
    "SV15\t「簡愛．延續」保障計劃3（5／10 年繳）\tSimply Love Encore 3 (SLE3) – 5/10 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + SLE3R_REMARK + "\t停售\t2020-01\t2021-09\tN\t",
    "SV16\t「財富晉薈」壽險計劃\tWealth Optima (WO)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WO_REMARK + "\t停售\t2020-01\t2022-12\tN\t",
    "SV17\t「諾享」保障計劃\tFortune Promise (FP)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + FP1_REMARK + "\t停售\t2020-04\t2022-02\tN\t",
    "SV18\t「息享易」儲蓄計劃\t\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + IE_REMARK + "\t停售\t2020-07\t2020-11\tN\t",
    "SV19\t「充裕未來•盈尚」（整付保費）\tBonus Power Vantage (BPV) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + BPVS_REMARK + "\t停售\t2020-08\t2025-07\tN\t",
    "SV20\t「充裕未來•盈尚」（5／10 年繳）\tBonus Power Vantage (BPV) – 5/10 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + BPVR_REMARK + "\t停售\t2020-08\t2025-07\tN\t",
    "SV21\t盈御多元貨幣計劃（整付保費）\tGlobal Power Multi-Currency Plan (GP) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + GP1S_REMARK + "\t停售\t2021-06\t2022-12\tN\t",
    "SV22\t盈御多元貨幣計劃（5 年繳）\tGlobal Power Multi-Currency Plan (GP) – 5 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + GP1R_REMARK + "\t停售\t2021-06\t2022-12\tN\t",
    "SV23\t「簡愛．延續」儲蓄保險計劃5（整付保費）\tSimply Love Encore 5 (SLE5) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + SES_REMARK + "\t現有產品\t2021-07\t\tN\t",
    "SV24\t「簡愛．延續」儲蓄保險計劃5（5／10 年繳）\tSimply Love Encore 5 (SLE5) – 5/10 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + SER_REMARK + "\t現有產品\t2021-07\t\tN\t",
    "SV25\t「樂怡人生」保險計劃\tSerene Life\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + SL_REMARK + "\t現有產品\t2021-08\t\tN\t",
    "SV26\t「樂怡人生」保險計劃（週年紅利）\tSerene Life (Annual Dividends)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + SL_REMARK + "\t現有產品\t2021-08\t\tN\t",
    "SV27\t「財富顯裕」儲蓄保險計劃\tWealth Enrich (WER)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WER_REMARK + "\t現有產品\t2022-01\t\tN\t",
    "SV28\t「諾享」儲蓄保險計劃2\tFortune Promise 2 (FP2)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + FP_REMARK + "\t現有產品\t2022-01\t\tN\t",
    "SV29\t「樂滿明天」儲蓄計劃\tBrighter Tomorrow (BT)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + BT_REMARK + "\t停售\t2022-04\t2022-08\tN\t",
    "SV30\t盈御多元貨幣計劃2（整付保費）\tGlobal Power Multi-Currency Plan 2 (GP2) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + GP2S_REMARK + "\t停售\t2022-10\t2024-02\tN\t",
    "SV31\t盈御多元貨幣計劃2（3／5／10 年繳）\tGlobal Power Multi-Currency Plan 2 (GP2) – 3/5/10 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + GP2R_REMARK + "\t停售\t2022-10\t2024-02\tN\t",
    "SV32\t「財富恆裕2 · 蔚」壽險計劃\tWealth Elite 2 – Sapphire (WE2S)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WE2S_REMARK + "\t停售\t2022-11\t2026-08\tN\t",
    "SV33\t「財富恆裕2 · 霞」壽險計劃\tWealth Elite 2 (WE2R)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WE2R_REMARK + "\t停售\t2023-07\t2026-08\tN\t",
    "SV34\t盈御多元貨幣儲蓄保險計劃3（整付保費）\tGlobal Power Multi-Currency Plan 3 (GP3) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + GPS_REMARK + "\t現有產品\t2024-01\t\tN\t",
    "SV35\t盈御多元貨幣儲蓄保險計劃3（3／5／10 年繳）\tGlobal Power Multi-Currency Plan 3 (GP3) – 3/5/10 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + GPR_REMARK + "\t現有產品\t2024-01\t\tN\t",
    "SV36\tAIA「承諾您」儲蓄計劃\tAIA PromiseSaver (APS)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + APS_REMARK + "\t停售\t2024-10\t2025-02\tN\t",
    "SV37\t活享儲蓄計劃\tFlexiAchiever Savings Plan (FA)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + FA_REMARK + "\t停售\t2025-01\t2025-09\tN\t",
    "SV38\t[友扣稅] AIA延期年金計劃2\tAIA Deferred Annuity Plan 2 (ADAP2)\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + AD_REMARK + "\t現有產品\t2025-02\t\tN\t",
    "SV39\t「財富源源」儲蓄保險計劃\tWealth Generation (WG)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WG_REMARK + "\t現有產品\t2025-06\t\tN\t",
    "SV40\t環宇盈活儲蓄保險計劃（整付保費）\tGlobalFlexi Savings Insurance Plan (GF) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + GFS_REMARK + "\t現有產品\t2025-07\t\tN\t",
    "SV41\t環宇盈活儲蓄保險計劃（5 年繳）\tGlobalFlexi Savings Insurance Plan (GF) – 5 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + GF5_REMARK + "\t現有產品\t2025-07\t\tN\t",
    "SV42\t「活然人生」保險計劃\t\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + PL_REMARK + "\t現有產品\t2026-01\t\tN\t",
    "SV43\t財富盈活儲蓄保險計劃（整付保費）\tWealth Flexi Savings Insurance Plan (WF) – Single Premium\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WFS_REMARK + "\t現有產品\t2026-06\t\tN\t",
    "SV44\t財富盈活儲蓄保險計劃（5 年繳）\tWealth Flexi Savings Insurance Plan (WF) – 5 Pay\t終身及儲蓄壽險\tY\t10%\t0%\t0%\t\t" + WF5_REMARK + "\t現有產品\t2026-06\t\tN\t",
    "SV45\t「財富恆裕」人壽保險計劃3\tWealth Elite Life Insurance Plan 3 (WE3)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + WE_REMARK + "\t現有產品\t2026-08\t\tN\t",
    "SV46\t優悅年金保險計劃\tEverBliss Annuity Insurance Plan (EBAP)\t終身及儲蓄壽險\tN\t0%\t0%\t0%\t\t" + EB_REMARK + "\t現有產品\t2026-09\t\tN\t",
    "CI01\t「一世無憂」住院保障計劃\tPHP (20WLHBN5)\t危疾\tY\t10%\t0%\t0%\t\t" + PHP_REMARK + "\t停售\t2001-09\t2003-02\tN\t",
    "CI02\t至專8保\tDouble 8 Insurance Plan (D8)\t危疾\tN\t0%\t0%\t0%\t\t" + D8_REMARK + "\t停售\t2003-03\t2003-07\tN\t",
    "CI03\t全衛您保障計劃\tCP\t危疾\tY\t10%\t0%\t0%\t\t" + CP_REMARK + "\t停售\t2003-08\t2006-11\tN\t\t5%\t7\t8",
    "CI04\t康全保35\tHG35P\t危疾\tN\t0%\t0%\t0%\t\t" + HG35K_REMARK + "\t停售\t2003-08\t2004-09\tY\t55",
    "CI05\t保費回贈 – 危疾保障\tPremium Refund – Critical Illness\t危疾\tY\t10%\t0%\t0%\t\t" + ROPC_REMARK + "\t停售\t2003-12\t2011-08\tN\t",
    "CI06\t萬應危疾錦囊計劃\tSuperior Critical Illness Plan (SCIP)\t危疾\tN\t0%\t0%\t0%\t\t" + SCIP_REMARK + "\t停售\t2004-03\t2011-07\tY\t80",
    "CI07\t倍康保39\tHealthGuard 39 (HG39)\t危疾\tN\t0%\t0%\t0%\t\t" + HG39_REMARK + "\t停售\t2004-08\t2009-08\tY\t70",
    "CI08\t康全保39\tHG39P\t危疾\tN\t0%\t0%\t0%\t\t" + HG39K_REMARK + "\t停售\t2004-08\t2005-07\tY\t70",
    "CI09\t安心百歲保\tHealth 100 (HWLN5)\t危疾\tY\t10%\t0%\t0%\t\t" + H100_REMARK + "\t停售\t2006-07\t2011-07\tN\t",
    "CI10\t「癌保易」保障計劃\tCancer Care Protection Plan (CCPP)\t危疾\tN\t0%\t0%\t0%\t\t" + CCP_REMARK + "\t停售\t2007-02\t\tY\t70",
    "CI11\t易達安心保\tExecutive Care (ex-care)\t危疾\tY\t10%\t0%\t0%\t\t" + EXC_REMARK + "\t停售\t2009-06\t2011-07\tN\t",
    "CI12\t特級倍康保\tSuper HealthGuard\t危疾\tN\t0%\t0%\t0%\t\t" + SHG_REMARK + "\t停售\t2009-08\t2011-07\tY\t70",
    "CI13\t進泰安心保\tPrime Care Pro (PCP)\t危疾\tY\t10%\t0%\t0%\t\t" + PCP1_REMARK + "\t停售\t2012-08\t2016-03\tN\t",
    "CI14\t「泰然安心」危疾保險計劃2\tExecutive Care Pro 2 (ECP2)\t危疾\tY\t10%\t0%\t0%\t\t" + ECP_REMARK + "\t現有產品\t2013-08\t\tN\t",
    "CI15\t「多重安心」危疾保險計劃2\tMultiple Care Pro 2 (MCP2)\t危疾\tY\t10%\t0%\t0%\t\t" + MCP_REMARK + "\t現有產品\t2013-08\t\tN\t",
    "CI16\t多重進泰安心保\tSmart Care Pro (SCP)\t危疾\tY\t10%\t0%\t0%\t\t" + SCP_REMARK + "\t停售\t2014-04\t2021-09\tN\t",
    "CI17\t「進泰安心」危疾保險計劃2\tPrime Care Pro 2 (PCP2)\t危疾\tY\t10%\t0%\t0%\t\t" + PCP_REMARK + "\t現有產品\t2016-03\t\tN\t",
    "CI18\t加裕倍安保\tProtect Elevator (PE)\t危疾\tY\t10%\t0%\t0%\t\t" + PE_REMARK + "\t停售\t2016-03\t2018-01\tN\t",
    "CI19\t加裕倍安保（加強版）\tProtect Elevator Plus (PEP)\t危疾\tY\t10%\t0%\t0%\t\t" + PEP_REMARK + "\t停售\t2016-03\t2018-01\tN\t",
    "CI20\t「多重智倍」危疾保險計劃\tSmart Elite Ultra (SEU)\t危疾\tY\t10%\t0%\t0%\t\t" + SEU_REMARK + "\t現有產品\t2017-06\t\tN\t",
    "CI21\t智護癌症保\tCancer Care Essence (CCE)\t危疾\tN\t0%\t0%\t0%\t\t" + CC_REMARK + "\t現有產品\t2018-06\t\tN\t",
    "CI22\t「進添」保險計劃 – 癌症保障\tLevel-Up Protect Cancer Plan (LUP)\t危疾\tY\t10%\t0%\t0%\t\t" + LU_REMARK + "\t現有產品\t2018-11\t\tN\t\t3%/1.5%/3%\t7/11/16\t10/15/99",
    "CI23\t「進添明珠」保險計劃 – 癌症保障\tLevel-Up Protect Pearl Cancer Plan (LUPP)\t危疾\tY\t10%\t0%\t0%\t\t" + LU_REMARK + "\t現有產品\t2018-11\t\tN\t\t3%/1.5%/3%\t7/11/16\t10/15/99",
    "CI24\t簡護危疾保\tSimple Care Essence (SCE)\t危疾\tN\t0%\t0%\t0%\t\t" + SC_REMARK + "\t現有產品\t2020-07\t\tY\t80",
    "CI25\t簡護危疾明珠保\tSimple Care Essence (Pearl) (SCEP)\t危疾\tN\t0%\t0%\t0%\t\t" + SC_REMARK + "\t現有產品\t2020-07\t\tY\t80",
    "CI26\t加裕智倍保3\tProtect Elite Ultra 3 (PEU3)\t危疾\tY\t10%\t0%\t0%\t\t" + PEU3_REMARK + "\t停售\t2020-07\t2022-06\tN\t",
    "CI27\t加裕智倍保3 – 首護摯寶\tPEU3FG\t危疾\tY\t10%\t0%\t0%\t\t" + PEU3FG_REMARK + "\t停售\t2020-07\t2022-06\tN\t",
    "CI28\t「智健康」保費回贈保障計劃\tClever Care Refundable Protection (CCR)\t危疾\tY\t10%\t0%\t0%\t\t" + CCR_REMARK + "\t停售\t2020-09\t2021-04\tN\t",
    "CI29\t守康易危疾保\tEasyGuard Care Essence (EGCE)\t危疾\tN\t0%\t0%\t0%\t\t" + EG_REMARK + "\t現有產品\t2021-04\t\tY\t85",
    "CI30\t愛伴航\tOn Your Side Plan (OYS)\t危疾\tY\t10%\t0%\t0%\t\t" + OYS1_REMARK + "\t停售\t2022-02\t2025-09\tN\t",
    "CI31\t愛伴航 – 首護摯寶\tOn Your Side Plan – First Gift (OYSFG)\t危疾\tY\t10%\t0%\t0%\t\t" + OYS1FG_REMARK + "\t停售\t2022-02\t2025-09\tN\t",
    "CI32\t「自在自選」危疾保險計劃\tAIA Assemble (AA)\t危疾\tY\t10%\t0%\t0%\t\t" + AA_REMARK + "\t現有產品\t2023-05\t\tN\t",
    "CI33\t「簡緻•愛伴航」保險計劃\tEssence – On Your Side Insurance Plan (EOYS)\t危疾\tY\t10%\t0%\t0%\t\t" + EO_REMARK + "\t現有產品\t2025-09\t\tN\t",
    "CI34\t「愛伴航」保險計劃2\tOn Your Side Insurance Plan 2 (OYS2)\t危疾\tY\t10%\t0%\t0%\t\t" + OY_REMARK + "\t現有產品\t2025-09\t\tN\t",
    "CI35\t「愛伴航 – 首護摯寶」保險計劃2\tOYS2FG\t危疾\tY\t10%\t0%\t0%\t\t" + OF_REMARK + "\t現有產品\t2025-09\t\tN\t",
    "SH01\tAIA 唯一摯保 – 癌症及嚴重傳染病保障\tAOACS\t嚴重程度健康保障\tN\t0%\t0%\t0%\t\t" + AO_REMARK + "\t現有產品\t2020-05\t\tY\t85",
    "SH02\tAIA 唯一摯保明珠 – 癌症及嚴重傳染病保障\tAOAPCS\t嚴重程度健康保障\tN\t0%\t0%\t0%\t\t" + AO_REMARK + "\t現有產品\t2020-05\t\tY\t85",
    "SH03\tAIA 唯一摯保 – 全面保障\tAOAFP\t嚴重程度健康保障\tN\t0%\t0%\t0%\t\t" + AO_REMARK + "\t現有產品\t2021-01\t\tY\t85",
    "SH04\tAIA 唯一摯保明珠 – 全面保障\tAOAPFP\t嚴重程度健康保障\tN\t0%\t0%\t0%\t\t" + AO_REMARK + "\t現有產品\t2021-01\t\tY\t85"
  ].join("\n");

  const UL_TAIL = "\t2.5%\t2.5%\t2.5%\t2.5%\t2.5%\t4.75%";
  const FS_TAIL = "\t17%\t5%\t5%\t5%\t5%\t5%\t5%\t5%\t5%\t1.5%\t1.5%\t1.5%\t1.5%\t1.5%\t3%";
  const SW_TAIL = "\t17%\t7.5%\t5%\t5%\t5%\t5%\t5%\t5%\t5%\t1.5%\t1.5%\t1.5%\t1.5%\t1.5%\t3%";
  const HJ_TAIL = "\t10%\t6.5%\t6.5%\t6.5%\t6.5%\t10%";
  const VS_TAIL = "\t7.5%\t7.5%\t7.5%\t7.5%\t7.5%\t10%";
  const MT_TAIL = "\t18%\t15%\t15%\t15%\t15%\t15%\t15%\t15%\t15%\t10%";
  const GP10_TAIL = "\t10%\t3%\t3%\t3%\t3%";
  const P5_TAIL = "\t5%\t2%\t2%\t2%";
  const FL6_TAIL = "\t4%\t2%\t2%\t2%\t2%";
  function ulRows(code) {
    return [
      code + "\t靈活供款\t18\t64\t54%" + UL_TAIL,
      code + "\t靈活供款\t65\t69\t48%" + UL_TAIL,
      code + "\t靈活供款\t70\t75\t41%" + UL_TAIL
    ];
  }
  function fsRows(code, maxAge) {
    const o = [code + "\t每年續保\t0\t65\t46%" + FS_TAIL];
    for (let a = 66; a <= maxAge; a++) o.push(code + "\t每年續保\t" + a + "\t" + a + "\t" + (46 - 2 * (a - 65)) + "%" + FS_TAIL);
    return o;
  }
  function stepRows(code, y1, tail) {
    const o = [code + "\t每年續保\t0\t65\t" + y1 + "%" + tail];
    for (let a = 66; a <= 77; a++) o.push(code + "\t每年續保\t" + a + "\t" + a + "\t" + (y1 - (a - 65)) + "%" + tail);
    o.push(code + "\t每年續保\t78\t80\t" + (y1 - 13) + "%" + tail);
    return o;
  }
  function sgRows(code) {
    const tm = "與保障期相同";
    const o = [code + "\t" + tm + "\t0\t65\t26%" + VS_TAIL];
    for (let a = 66; a <= 70; a++) o.push(code + "\t" + tm + "\t" + a + "\t" + a + "\t" + (91 - a) + "%" + VS_TAIL);
    return o;
  }
  function flexRows(code, single, lastFull, maxAge) {
    const term = single ? "整付" : "5";
    const tail = single ? "" : P5_TAIL;
    const rate = k => single ? (35 - k) / 10 : 25 - k;
    const o = [code + "\t" + term + "\t0\t" + lastFull + "\t" + rate(0) + "%" + tail];
    for (let k = 1; k <= 4; k++) o.push(code + "\t" + term + "\t" + (lastFull + k) + "\t" + (lastFull + k) + "\t" + rate(k) + "%" + tail);
    o.push(code + "\t" + term + "\t" + (lastFull + 5) + "\t" + maxAge + "\t" + rate(5) + "%" + tail);
    return o;
  }
  function declRows(code, term, y1, step, lastFull, lastStep, maxAge, tail) {
    const rate = a => Math.round((y1 - step * (a - lastFull)) * 100) / 100;
    const o = [code + "\t" + term + "\t0\t" + lastFull + "\t" + y1 + "%" + tail];
    for (let a = lastFull + 1; a < lastStep; a++) o.push(code + "\t" + term + "\t" + a + "\t" + a + "\t" + rate(a) + "%" + tail);
    o.push(code + "\t" + term + "\t" + lastStep + "\t" + maxAge + "\t" + rate(lastStep) + "%" + tail);
    return o;
  }
  function wgRows(code) {
    const o = [code + "\t整付\t0\t65\t3%"];
    for (let a = 66; a <= 74; a++) o.push(code + "\t整付\t" + a + "\t" + a + "\t" + (30 - (a - 65)) / 10 + "%");
    o.push(code + "\t整付\t75\t80\t2%");
    return o;
  }
  function gp3Rows(code) {
    const o = [code + "\t3\t0\t65\t11%"];
    for (let k = 1; k <= 4; k++) o.push(code + "\t3\t" + (65 + k) + "\t" + (65 + k) + "\t" + (110 - 3 * k) / 10 + "%");
    o.push(code + "\t3\t70\t75\t9.5%");
    return o;
  }
  function gp10Rows(code) {
    const o = [code + "\t10\t0\t65\t35%" + GP10_TAIL];
    for (let a = 66; a <= 70; a++) o.push(code + "\t10\t" + a + "\t" + a + "\t" + (35 - (a - 65)) + "%" + GP10_TAIL);
    return o;
  }
  function gp1Rows(code) {
    const o = [code + "\t5\t0\t60\t25%" + P5_TAIL];
    for (let a = 61; a <= 75; a++) {
      const r = a <= 70 ? 25 - 0.5 * (a - 60) : 20 - (a - 70);
      o.push(code + "\t5\t" + a + "\t" + a + "\t" + r + "%" + P5_TAIL);
    }
    return o;
  }
  // BP2／BP3／BPV 5／10 年繳：5 年同 gp1Rows；10 年 60 歲以上每歲減 0.75%
  function bp510Rows(code) {
    return gp1Rows(code).concat(declRows(code, "10", 35, 0.75, 60, 70, 70, GP10_TAIL));
  }
  function slRows(code) {
    return [
      code + "\t5\t0\t75\t15%\t3%\t3%\t3%\t3%",
      code + "\t10\t0\t70\t29%\t5%\t3%\t3%\t3%\t3%",
      code + "\t25\t0\t55\t54%\t15%\t3%\t3%\t3%\t3%"
    ];
  }
  function rep(v, k) {
    let s = "";
    for (let i = 0; i < k; i++) s += "\t" + v + "%";
    return s;
  }
  function oysRows(code, min, max10, max18, max25) {
    return [
      code + "\t10\t" + min + "\t" + max10 + "\t30%\t5%" + rep(3, 4),
      code + "\t18\t" + min + "\t" + max18 + "\t50%" + GP10_TAIL,
      code + "\t25\t" + min + "\t" + max25 + "\t54%\t15%" + rep(3, 4)
    ];
  }
  function tiered(code, min, max, y1, y2, y36, y710, y11) {
    return code + "\t每年續保\t" + min + "\t" + max + "\t" + y1 + "%\t" + y2 + "%" + rep(y36, 4) + rep(y710, 4) + "\t" + y11 + "%";
  }
  function opRows(code) {
    return [
      tiered(code, 0, 65, 25, 20, 15, 15, 10),
      tiered(code, 66, 70, 20, 15, 10, 10, 10)
    ];
  }
  function puRows(code) {
    return opRows(code).concat([
      tiered(code, 71, 75, 16, 8, 8, 8, 8),
      tiered(code, 76, 80, 13, 8, 5, 5, 5)
    ]);
  }
  function lupRows(code) {
    const tm = "至65歲";
    const byAge = [[46, 52, 10], [47, 50, 10], [48, 46, 10], [49, 42, 10], [50, 39, 10],
      [51, 37, 9], [52, 35, 8], [53, 33, 7], [54, 31, 6], [55, 29, 5]];
    const o = [
      code + "\t18\t0\t65\t50%\t10%" + rep(3, 4),
      code + "\t25\t0\t55\t54%\t15%" + rep(3, 4),
      code + "\t" + tm + "\t0\t45\t54%\t15%" + rep(3, 4)
    ];
    byAge.forEach(x => o.push(code + "\t" + tm + "\t" + x[0] + "\t" + x[0] + "\t" + x[1] + "%\t" + x[2] + "%" + rep(3, 4)));
    return o;
  }
  function ciRows(code) {
    return [
      code + "\t10\t0\t65\t29%\t5%" + rep(3, 4),
      code + "\t18\t0\t62\t50%" + GP10_TAIL,
      code + "\t25\t0\t55\t54%\t15%" + rep(3, 4)
    ];
  }
  function ecpRows(code) {
    return [
      code + "\t5\t0\t65\t20%\t3%" + rep(3, 3),
      code + "\t10\t0\t65\t29%\t5%" + rep(3, 4),
      code + "\t15\t0\t65\t39%" + GP10_TAIL,
      code + "\t18\t0\t62\t50%" + GP10_TAIL,
      code + "\t25\t0\t55\t54%\t15%" + rep(3, 4)
    ];
  }
  function t4Rows(code, min, max10, max18, max25, max30) {
    return [
      code + "\t10\t" + min + "\t" + max10 + "\t29%\t5%" + rep(3, 4),
      code + "\t18\t" + min + "\t" + max18 + "\t50%" + GP10_TAIL,
      code + "\t25\t" + min + "\t" + max25 + "\t54%\t15%" + rep(3, 4),
      code + "\t30\t" + min + "\t" + max30 + "\t54%\t27%" + rep(3, 4)
    ];
  }
  function excRows(code) {
    const tm = "至55歲";
    const byAge = [[36, 52, 10], [37, 50, 10], [38, 46, 10], [39, 42, 10], [40, 39, 10],
      [41, 37, 9], [42, 35, 8], [43, 33, 7], [44, 31, 6], [45, 29, 5]];
    const o = [
      code + "\t5\t0\t60\t15%\t3%" + rep(3, 3),
      code + "\t10\t0\t60\t29%\t5%" + rep(3, 4),
      code + "\t15\t0\t60\t39%" + GP10_TAIL,
      code + "\t18\t0\t60\t50%" + GP10_TAIL,
      code + "\t25\t0\t55\t54%\t15%" + rep(3, 4),
      code + "\t至80歲\t0\t60\t54%\t15%" + rep(3, 4),
      code + "\t" + tm + "\t0\t35\t54%\t15%" + rep(3, 4)
    ];
    byAge.forEach(x => o.push(code + "\t" + tm + "\t" + x[0] + "\t" + x[0] + "\t" + x[1] + "%\t" + x[2] + "%" + rep(3, 4)));
    return o;
  }
  function aoRows(code) {
    return [
      code + "\t每年續保\t0\t65\t30%\t10%\t5%",
      code + "\t每5年續保\t0\t65\t46%\t17%\t5%"
    ];
  }
  function ccpRows(code) {
    let s = code + "\t可續保至69歲\t18\t60\t35%";
    for (let y = 2; y <= 52; y++) s += "\t" + (y % 5 === 1 ? 30 : 18) + "%";
    return [s];
  }
  function h100Rows(code) {
    const o = [code + "\t20\t5\t50\t46%\t17%" + rep(5, 4)];
    for (let a = 51; a <= 60; a++) o.push(code + "\t至70歲\t" + a + "\t" + a + "\t" + (46 - 2 * (a - 50)) + "%\t17%" + rep(5, 4));
    return o;
  }

  const DEF_R = [
    "ILP01\t整付\t0\t99\t1%",
    "ILP02\t定期\t0\t99\t12%\t2.4%\t2.4%\t2.4%\t2.4%\t2.4%",
    "ILP03\t整付\t0\t99\t3.22%",
    "ILP04\t整付\t0\t99\t2.8%",
    "PA01\t12\t0\t63\t46%\t18%\t5%\t5%\t5%\t5%",
    "PA02\t8\t0\t55\t10%\t2%\t2%\t2%\t2%\t2%",
    "PA03\t12\t0\t63\t46%\t18%\t5%\t5%\t5%\t5%",
    "PA04\t每年續保\t18\t65\t40.5%\t18%\t30%",
    "PA05\t每年續保\t2\t17\t37.8%\t14%\t30%",
    "PA06\t每年續保\t50\t70\t40.5%\t18%\t30%",
    "PA07\t一次性繳付\t0\t99\t20%",
    "PA08\t每年續保\t0\t99\t40.5%\t18%\t18%\t18%\t18%\t18%\t20%",
    "PA09\t每年續保\t0\t99\t40.5%\t18%\t18%\t18%\t18%\t18%\t20%",
    "PA10\t每年續保\t0\t65\t40.5%\t18%\t30%",
    "PA10\t每年續保\t66\t66\t38.5%\t18%\t30%",
    "PA10\t每年續保\t67\t67\t36.5%\t18%\t30%",
    "PA10\t每年續保\t68\t68\t34.5%\t18%\t30%",
    "PA10\t每年續保\t69\t69\t32.5%\t18%\t30%",
    "PA10\t每年續保\t70\t70\t30.5%\t18%\t30%"
  ].concat(
    ulRows("UL01"), ulRows("UL02"), ulRows("UL03"), ulRows("UL04"),
    sgRows("MD01"),
    ["MD02\t10\t5\t60\t15%\t2%\t2%\t2%\t2%\t2%"],
    ["MD03\t至85歲\t40\t60\t26%" + MT_TAIL, "MD04\t至85歲\t40\t60\t26%" + MT_TAIL],
    opRows("MD05"), opRows("MD06"),
    stepRows("MD07", 26, VS_TAIL), stepRows("MD08", 26, VS_TAIL),
    stepRows("MD09", 26, HJ_TAIL),
    fsRows("MD10", 70), fsRows("MD11", 70),
    puRows("MD12"), ["MD13\t每年續保\t0\t75\t15%\t10%"], puRows("MD14"),
    opRows("MD15"), ["MD16\t一次性繳付\t18\t45\t10%"],
    opRows("MD17"), ["MD18\t一次性繳付\t18\t45\t10%"],
    stepRows("MD19", 30, SW_TAIL), stepRows("MD20", 30, SW_TAIL),
    fsRows("MD21", 75),
    [
      "SV01\t3\t0\t60\t10%\t1%\t1%",
      "SV01\t5\t0\t60\t15%" + rep(1, 4),
      "SV01\t8\t0\t60\t18%" + rep(2, 5),
      "SV01\t12\t0\t60\t23.5%" + rep(2, 5),
      "SV01\t18\t0\t60\t36%" + rep(3, 5),
      "SV02\t3\t0\t67\t8%\t1%\t1%",
      "SV02\t7\t0\t65\t14%" + rep(1, 5),
      "SV02\t12\t0\t60\t34%" + rep(1, 5)
    ],
    declRows("SV03", "整付", 2.97, 0.1, 65, 80, 80, ""),
    declRows("SV04", "3", 8, 0.2, 65, 80, 80, "\t1%\t1%"),
    declRows("SV04", "5", 13, 0.5, 65, 80, 80, "\t1%\t1%\t1%\t1%"),
    [
      "SV05\t整付\t0\t75\t3.5%",
      "SV06\t5\t0\t65\t25%" + P5_TAIL,
      "SV06\t10\t0\t60\t35%" + GP10_TAIL,
      "SV06\t18\t0\t60\t50%" + GP10_TAIL,
      "SV06\t25\t0\t55\t54%\t15%\t3%\t3%\t3%\t3%",
      "SV07\t整付\t18\t70\t3.7%",
      "SV08\t5\t18\t65\t25%" + P5_TAIL,
      "SV08\t12\t18\t65\t40%" + GP10_TAIL,
      "SV08\t18\t18\t60\t45%\t13%\t3%\t3%\t3%\t3%"
    ],
    bp510Rows("SV09"),
    bp510Rows("SV10"),
    ["SV11\t5\t18\t60\t15%\t1%\t1%\t1%\t1%"],
    declRows("SV12", "6", 25, 1, 60, 65, 65, FL6_TAIL),
    [
      "SV12\t10\t0\t60\t30%\t4%\t2%\t2%\t2%\t2%",
      "SV12\t15\t0\t55\t40%\t8%\t3%\t3%\t3%\t3%",
      "SV12\t20\t0\t55\t50%\t10%\t3%\t3%\t3%\t3%"
    ],
    ["SV13\t2\t0\t70\t1%\t0%"],
    declRows("SV14", "整付", 3.5, 0.1, 65, 75, 80, ""),
    declRows("SV15", "5", 25, 1, 65, 75, 80, P5_TAIL),
    declRows("SV15", "10", 35, 1.5, 65, 75, 75, GP10_TAIL),
    ["SV16\t整付\t18\t58\t3.7%"],
    declRows("SV17", "整付", 3.5, 0.2, 65, 70, 70, ""),
    ["SV18\t2\t0\t70\t1%\t0%"],
    declRows("SV19", "整付", 3.5, 0.1, 65, 75, 80, ""),
    bp510Rows("SV20"),
    declRows("SV21", "整付", 3.5, 0.1, 65, 75, 80, ""),
    gp1Rows("SV22"),
    declRows("SV23", "整付", 3.5, 0.1, 65, 75, 80, ""),
    declRows("SV24", "5", 25, 1, 65, 75, 80, P5_TAIL),
    declRows("SV24", "10", 35, 1.5, 65, 75, 75, GP10_TAIL),
    slRows("SV25"), slRows("SV26"),
    wgRows("SV27"),
    declRows("SV28", "整付", 3.5, 0.2, 65, 70, 70, ""),
    declRows("SV29", "2", 3.8, 0.1, 60, 70, 70, "\t0.1%"),
    flexRows("SV30", true, 65, 80),
    gp3Rows("SV31"), flexRows("SV31", false, 65, 75), gp10Rows("SV31"),
    ["SV32\t整付\t18\t75\t4%", "SV33\t整付\t18\t75\t4%"],
    flexRows("SV34", true, 65, 80),
    gp3Rows("SV35"), flexRows("SV35", false, 65, 75), gp10Rows("SV35"),
    ["SV36\t2\t0\t70\t2%\t0%"],
    declRows("SV37", "5", 22, 1, 65, 70, 75, P5_TAIL),
    ["SV38\t5\t18\t70\t15%\t1%\t1%\t1%\t1%"],
    wgRows("SV39"),
    flexRows("SV40", true, 65, 80), flexRows("SV41", false, 65, 75),
    ["SV42\t5\t0\t75\t25%\t5%\t2%\t2%\t2%", "SV42\t30\t0\t55\t54%\t18%\t3%\t3%\t3%\t3%"],
    flexRows("SV43", true, 69, 85), flexRows("SV44", false, 69, 80),
    ["SV45\t整付\t0\t75\t4%", "SV46\t整付\t40\t70\t3.2%", "SV46\t整付\t71\t75\t3%"],
    [
      "CI01\t20\t0\t70\t54%\t25%" + rep(5, 4),
      "CI02\t8\t18\t60\t60%\t20%\t10%\t10%" + rep(5, 4),
      "CI03\t8\t0\t99\t54%\t20%" + rep(5, 4),
      "CI04\t至55歲\t0\t50\t40.5%\t18%\t30%",
      "CI05\t10\t0\t99\t8.1%\t5%" + rep(2, 4),
      "CI06\t至80歲\t0\t60\t46%\t17%\t5%",
      "CI07\t可續保至69歲\t0\t60\t40.5%\t18%\t30%",
      "CI08\t可續保至69歲\t0\t50\t40.5%\t18%\t30%"
    ],
    h100Rows("CI09"),
    ccpRows("CI10"),
    excRows("CI11"),
    ["CI12\t可續保至69歲\t0\t60\t40.5%\t18%\t30%"],
    ciRows("CI13"),
    ecpRows("CI14"), ecpRows("CI15"),
    ciRows("CI16"),
    ciRows("CI17"), ciRows("CI18"), ciRows("CI19"),
    ciRows("CI20"),
    ["CI21\t每年續保\t18\t60\t22.95%\t8.5%" + rep(10, 4)],
    lupRows("CI22"), lupRows("CI23"),
    ["CI24\t至80歲\t0\t65\t46%\t17%\t5%", "CI25\t至80歲\t0\t65\t46%\t17%\t5%"],
    t4Rows("CI26", 0, 65, 62, 55, 50), t4Rows("CI27", 18, 45, 45, 45, 45),
    ["CI28\t定期繳付\t0\t50\t18%\t5%" + rep(2, 4)],
    ["CI29\t每年續保\t18\t65\t30%\t10%\t5%"],
    t4Rows("CI30", 0, 65, 62, 55, 50), t4Rows("CI31", 18, 45, 45, 45, 45),
    [
      "CI32\t10\t0\t65\t29%\t5%" + rep(3, 4),
      "CI32\t18\t0\t62\t50%" + GP10_TAIL,
      "CI32\t25\t0\t55\t54%\t15%" + rep(3, 4),
      "CI32\t30\t0\t50\t54%\t27%" + rep(3, 4)
    ],
    oysRows("CI33", 0, 65, 62, 55),
    oysRows("CI34", 0, 65, 62, 55),
    oysRows("CI35", 18, 45, 45, 45),
    aoRows("SH01"), aoRows("SH02"), aoRows("SH03"), aoRows("SH04")
  ).join("\n");