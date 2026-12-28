window.PROBLEMS = [
  {
    id: "p01", topic: "perf", title: "用指令占比求整段程序的 IPC",
    source: "2024 秋 · Quiz 1A · Q2", kind: "小测改编",
    q: "程序中的动态指令按下表分布。各类指令的周期开销可直接相加。求平均 CPI 和整体 IPC，再用执行 1 000 条指令所需的总周期验证。",
    en: "The table gives dynamic instruction fractions and class-specific IPCs. Assume the cycle costs are additive. Compute the average CPI and overall IPC, then check your result on 1,000 instructions.",
    given: [["指令类别", "指令占比", "IPC"], ["ALU", "40%", "1"], ["Load", "30%", "0.2"], ["Store", "20%", "0.25"], ["Branch", "10%", "0.5"]],
    steps: [
      "占比的分母是指令数。要让各项可以相加，先把每类 IPC 取倒数，换成每条指令所耗周期数。四类 CPI 依次是 1、5、4、2。",
      "按指令占比加权，CPI = 0.4 × 1 + 0.3 × 5 + 0.2 × 4 + 0.1 × 2 = 2.9。",
      "整体 IPC = 总指令数 ÷ 总周期数 = 1 ÷ 2.9 = 10/29。逐类数周期也得到 1 000 ÷ 2 900。"
    ],
    table: [["类别", "指令数", "CPI", "周期数"], ["ALU", "400", "1", "400"], ["Load", "300", "5", "1 500"], ["Store", "200", "4", "800"], ["Branch", "100", "2", "200"], ["合计", "1 000", "2.9", "2 900"]],
    answer: "平均 CPI = 2.9，整体 IPC = 10/29 ≈ 0.345。",
    trap: "直接按指令占比加权 IPC 会得到 0.56。若要直接加权 IPC，权重应是各类指令占用的周期比例。"
  },
  {
    id: "p02", topic: "perf", title: "由目标加速比反推优化覆盖率",
    source: "2025 秋 · Quiz 1A · Q3", kind: "小测改编",
    q: "原程序有三个互不重叠的可优化部分，局部加速比分别为 30、20、10。前两部分各占原总时间的 30%，其余未优化部分耗时不变。第三部分至少应占原总时间的多少，才能达到 10 倍整体加速？请同时验证该比例可行。",
    en: "Three disjoint regions are sped up by factors of 30, 20 and 10. Each of the first two takes 30% of the original runtime. All other code stays unchanged. What minimum fraction must the third region occupy for at least a 10× speedup? Check feasibility.",
    steps: [
      "把原时间归一化为 1。第三部分原占比记为 x，未改进部分占 1 − 0.3 − 0.3 − x = 0.4 − x，因此 0 ≤ x ≤ 0.4。",
      "优化后各部分时间相加，T′ = 0.3/30 + 0.3/20 + x/10 + (0.4 − x) = 0.425 − 0.9x。",
      "要求 1/T′ ≥ 10，即 T′ ≤ 0.1。解得 x ≥ 0.325/0.9 = 13/36。这个下界小于 0.4，满足占比约束。",
      "取等号复算，未优化部分占 7/180，第三部分降至 13/360。四项相加为 0.01 + 0.015 + 13/360 + 7/180 = 0.1。"
    ],
    answer: "至少 13/36，约 36.111…%。若要求精确到 0.01 个百分点且仍达标，应向上取到 36.12%。",
    trap: "把 0.36 当精确答案会得到 T′ = 0.101，整体加速约 9.90 倍。先保留分数，再按题目要求舍入。"
  },
  {
    id: "p03", topic: "pipe", title: "五级流水线的延迟与吞吐量",
    source: "2024 秋 · Quiz 1B · Q5 ／ 2025 秋 · Quiz 1B · Q4", kind: "小测改编",
    q: "一条指令依次经过五段组合逻辑，耗时 1.0、0.6、0.9、1.2、0.4 ns。比较单周期处理器与理想单发射五级流水线的单条延迟和稳态吞吐量。追加计算从空流水线开始执行 100 条独立指令的耗时和加速比，忽略流水寄存器开销与所有停顿。",
    en: "Five stages take 1.0, 0.6, 0.9, 1.2 and 0.4 ns. Compare latency and steady-state throughput for a single-cycle design and an ideal single-issue pipeline. Also find the runtime and speedup for 100 independent instructions starting empty. Ignore register overhead and stalls.",
    steps: [
      "单周期设计让一条指令在一个时钟内完成所有逻辑。周期为 1.0 + 0.6 + 0.9 + 1.2 + 0.4 = 4.1 ns，因此每纳秒完成 1/4.1 条。",
      "流水线时钟由最慢的一级决定，周期是 1.2 ns。第一条指令走完五级要 6 ns，流水线填满后每 1.2 ns 完成一条。",
      "100 条指令要先等第一条走完 5 拍，再花 99 拍。流水线共花 104 × 1.2 = 124.8 ns，单周期设计花 100 × 4.1 = 410 ns。",
      "有限长度加速比为 410/124.8 ≈ 3.29。指令数趋于无穷时，填充成本可以忽略，极限为 4.1/1.2 ≈ 3.42。"
    ],
    table: [["设计", "单条延迟", "稳态吞吐量", "100 条耗时"], ["单周期", "4.1 ns", "0.244 条/ns", "410 ns"], ["五级流水", "6.0 ns", "0.833 条/ns", "124.8 ns"]],
    answer: "流水线延迟 6 ns，稳态吞吐量约 0.833 条/ns。100 条时加速约 3.29 倍。",
    trap: "五级只说明一条指令经过五拍。各级延时不等，稳态加速也达不到五倍。"
  },
  {
    id: "p04", topic: "pipe", title: "Load 后紧接加法与分支，气泡插在哪一拍？",
    source: "2025 秋 · Quiz 1B · Q5 ／ 2024 秋 · Quiz 2B · Q2", kind: "小测改编",
    q: "五级单发射流水线采用 IF、ID、EX、MEM、WB。Load 数据在 MEM 末可用，算术结果在 EX 末可用，均可前递到下一拍的 EX 或 ID 比较器。无分支预测，分支判定后下一拍才取后继指令，设此次分支不跳转。指出数据与控制冒险，分别计算在 EX、ID 判定分支时的数据停顿、纯控制代价和 I4 最早取指周期。I1 在第 1 拍取指。",
    en: "In a single-issue IF–ID–EX–MEM–WB pipeline, a load produces data at the end of MEM and an ALU operation at the end of EX. Either can forward to EX or an ID comparator in the next cycle. Fetch resumes one cycle after branch resolution. I1 starts in cycle 1 and the branch falls through. Identify hazards, data stalls, pure control stalls and I4's earliest fetch for EX versus ID resolution.",
    given: [["序号", "指令"], ["I1", "ld x6, 0(x5)"], ["I2", "add x7, x6, x10"], ["I3", "beq x22, x7, L1"], ["I4", "addi x22, x22, 1"], ["L1", "后继位置"]],
    steps: [
      "I1 → I2 在 x6 上、I2 → I3 在 x7 上都是 RAW。I4 是否执行由 I3 决定，属于控制冒险。I3 先读 x22、I4 后写 x22，在这里不会导致额外停顿。",
      "I1 于第 4 拍末完成 MEM。I2 原想在第 4 拍进入 EX，早了一拍，必须冻结前端并插入一个气泡，改到第 5 拍执行。I3 的有效 ID 随之推迟到第 5 拍。",
      "在 EX 比较时，I3 的 EX 是第 6 拍，可直接接收第 5 拍末的 x7。若无控制冒险，I4 本可在第 5 拍取指。现在要等到第 7 拍，纯控制代价为 2 拍。",
      "在 ID 比较时，I3 第 5 拍还拿不到 x7，必须再等一拍。第 6 拍在 ID 作出判断后，第 7 拍取 I4。提前判断节约的一拍被新增的 RAW 停顿抵消。"
    ],
    table: [["比较位置", "I2 执行", "I3 判定", "数据停顿", "纯控制代价", "I4 取指"], ["EX", "5", "6", "1 拍", "2 拍", "7"], ["ID", "5", "6", "2 拍", "1 拍", "7"]],
    answer: "EX 判定时为 1 拍数据停顿加 2 拍控制停顿，ID 判定时为 2 加 1。两种设计均在第 7 拍取 I4。",
    trap: "把比较器前移也会提前需要操作数的时刻。只有题设允许通往 ID 的前递路径，才可套用这里的拍数。"
  },
  {
    id: "p05", topic: "pipe", title: "单发射、双发射与乱序调度的最短排程",
    source: "2024 秋 · Quiz 2B · Q5", kind: "小测改编",
    q: "七条指令的操作见表。若生产者在第 t 拍发射，Load 的使用者最早在 t+4 发射，其他生产者的使用者最早在 t+1 发射。无内存别名，功能部件充足，乱序窗口能看到全部指令。顺序发射不得跨过未就绪的指令。分别为顺序单发、乱序单发、顺序双发、乱序双发给出最少发射周期数和可行排程。只计到最后一条发射。",
    en: "A consumer can issue four cycles after a load or one cycle after any other producer. Assume no memory aliasing, enough functional units and a full instruction window. In-order issue cannot skip an unready instruction. Find a shortest issue schedule for each combination of width 1 or 2 and in-order or out-of-order issue. Stop at the final issue.",
    given: [["编号", "操作"], ["A", "R1 ← Load 16[R2]"], ["B", "R3 ← R1 + R4"], ["C", "R6 ← Load 8[R9]"], ["D", "R5 ← R2 − 4"], ["E", "R7 ← Load 20[R5]"], ["F", "R8 ← R8 − 1"], ["G", "R10 ← Load 8[R8]"]],
    steps: [
      "先画有延迟的依赖边。A → B 的最小间距为 4，D → E 和 F → G 的间距都为 1。C 独立。A 最早在第 1 拍，因此 B 至少要等到第 5 拍。",
      "顺序单发时，第 2 至 4 拍都被 B 挡住。第 5 至 10 拍依次发射 B 到 G，共 10 拍。",
      "乱序单发的下界是 7 拍。先发射 A、C、D、F，到第 5 拍发射 B，此时 E、G 也都可在之后发射，恰好做到 7 拍。",
      "顺序双发时，第 5 拍可同时发射 B、C。D 与 E 不能同拍，F 与 G 也不能同拍，所以余下四条还需 3 拍。乱序双发则可先把独立链排好，最后等 B，第 5 拍达到下界。"
    ],
    table: [["周期", "顺序单发", "乱序单发", "顺序双发", "乱序双发"], ["1", "A", "A", "A", "A、D"], ["2", "—", "C", "—", "C、F"], ["3", "—", "D", "—", "E、G"], ["4", "—", "F", "—", "—"], ["5", "B", "B", "B、C", "B"], ["6", "C", "E", "D", "—"], ["7", "D", "G", "E、F", "—"], ["8", "E", "—", "G", "—"], ["9", "F", "—", "—", "—"], ["10", "G", "—", "—", "—"]],
    answer: "顺序单发 10 拍，乱序单发 7 拍，顺序双发 8 拍，乱序双发 5 拍。",
    trap: "“至少 4 拍之后”对应 1 → 5，中间只有 3 个空槽。双发也不能让存在一拍依赖的两条指令同时发射。"
  },
  {
    id: "p06", topic: "ooo", title: "逐条更新 RAT，辨别物理寄存器用量",
    source: "2025 秋 · Quiz 2A · Q5", kind: "小测改编",
    q: "三条指令按表中次序重命名。约定初始 r4 → p2、r5 → p1，原 r6 映射至 p0，空闲列表依次给出 p3、p4、p5，期间不回收。逐条写出重命名结果和最终 RAT。三条新指令的显式操作数共涉及多少个不同的物理寄存器？其中新分配了几个？哪些 RAW 必须保留？",
    en: "Initially r4 maps to p2, r5 to p1 and r6 to p0. Allocate p3, p4 and p5 in order without recycling. Rename the instructions and give the final RAT. How many distinct physical registers appear in the renamed instructions, how many are newly allocated, and which RAW dependencies remain?",
    given: [["序号", "目的寄存器在前"], ["I1", "mul r6, r4, r5"], ["I2", "sub r4, r6, r5"], ["I3", "add r5, r4, r6"]],
    steps: [
      "每条指令先查两个源操作数的现有映射，再为目的寄存器分配新名字。I1 取 p2 和 p1，把新 r6 定为 p3。旧 r6 的值没有被这三条指令读取。",
      "I2 读取 I1 产生的 p3 与原来的 p1。把 r4 改映到 p4，I1 仍保留 p2 作为自己的输入，I2 无须等待 I1 读完原 r4 才能改写物理位置。",
      "I3 读取 p4、p3，把 r5 改映到 p5。I1、I2 要读的 p1 仍然有效。保留下来的 RAW 是 I1 → I2、I1 → I3 以及 I2 → I3。",
      "汇总显式源、目标的并集为 {p1, p2, p3, p4, p5}。p0 可能仍需用于恢复，但不在改写后的三条指令中。"
    ],
    table: [["指令", "重命名结果", "r4", "r5", "r6"], ["初始", "—", "p2", "p1", "p0"], ["I1", "mul p3, p2, p1", "p2", "p1", "p3"], ["I2", "sub p4, p3, p1", "p4", "p1", "p3"], ["I3", "add p5, p4, p3", "p4", "p5", "p3"]],
    answer: "显式使用 5 个，新分配 3 个。最终 r4 → p4、r5 → p5、r6 → p3。三条 RAW 边均保留。",
    trap: "先分清题目问的是新分配数、指令里出现的名字数，还是恢复状态也算在内的占用量。三种计数口径不同。"
  },
  {
    id: "p07", topic: "ooo", title: "Tomasulo、单条 CDB 与 ROB 的逐周期推演",
    source: "2025 秋 · Quiz 2A · Q4、Quiz 2B · Q4–5", kind: "小测改编",
    q: "把原选择题的调度规则用于下表新增的指令序列。采用 Tomasulo + ROB，按序每拍发射一条至保留站，从第 1 拍开始。寄存器重命名，初始源均就绪，功能部件、ROB 和保留站充足。最早在发射和全部源广播后的下一拍开始执行。执行结束后下一拍起可申请唯一 CDB，冲突时最老者优先。每拍最多按序提交一条，写回后下一拍起可提交。列出各条发射、执行、写回、提交时刻。若 I2 在执行结束时报告异常，哪些结果可以保留在架构状态中？",
    en: "Apply the scheduling rules to this new trace. Tomasulo with a ROB issues one instruction in order per cycle starting at 1. Use renaming, initially ready sources and ample resources. Execution starts no earlier than the cycle after both issue and all input broadcasts. One CDB broadcasts the oldest eligible result per cycle, starting one cycle after execution ends. Commit one instruction in order per cycle, starting one cycle after write-back. Give the schedule and precise state if I2 faults at the end of execution.",
    given: [["序号", "操作", "执行周期"], ["I1", "MUL R1, R2, R3", "4"], ["I2", "ADD R4, R1, R5", "1"], ["I3", "SUB R1, R6, R7", "1"], ["I4", "XOR R8, R6, R9", "1"]],
    steps: [
      "先排无异常的基线。I1、I2、I3、I4 分别在第 1、2、3、4 拍进入保留站。I2 绑定的是 I1 产生的旧版 R1。I3 拿到新版 R1，消除了与 I1 的 WAW 及与 I2 的 WAR。",
      "I1 在第 2 至 5 拍执行。I3 不依赖 I1，第 4 拍即可执行，第 5 拍广播。这个广播的标签与 I2 等待的标签不同，不能唤醒 I2。",
      "I4 在第 5 拍执行完，和 I1 都希望第 6 拍广播。I1 更老，先在第 6 拍写回，I4 顺延至第 7 拍。I2 在第 7 拍执行，第 8 拍写回。",
      "第 7 拍可以提交 I1。第 8 拍队首 I2 还在写回，I3、I4 不能越过它。无异常时再于第 9、10、11 拍依次提交 I2、I3、I4。",
      "若改为 I2 在执行时报告异常，ROB 记录错误并在它到达队首时处理。保留 I1，撤销 I2 及更年轻指令对架构状态的影响，R1 恢复为 I1 产生的版本。"
    ],
    table: [["无异常", "Issue", "Execute", "CDB / WB", "Commit"], ["I1", "1", "2–5", "6", "7"], ["I2", "2", "7", "8", "9"], ["I3", "3", "4", "5", "10"], ["I4", "4", "5", "7", "11"]],
    answer: "写回顺序 I3 → I1 → I4 → I2，提交顺序 I1 → I2 → I3 → I4。I2 发生精确异常时仅保留 I1。",
    trap: "这里 Issue 表示进入保留站。若题目把 Issue 定义为从就绪队列送到执行单元，阶段名称和周期表会变。写回早也不代表能提前提交。"
  },
  {
    id: "p08", topic: "branch", title: "从循环条件推导一位与两位预测器的准确率",
    source: "2025 秋 · Quiz 2A、2B · Q1 ／ 2024 秋 · Quiz 2B · Q1", kind: "小测改编",
    q: "循环每轮把 i 清零，在入口测试 i ≤ k，成立就跳转到循环体，执行完 i++ 后回到入口，否则退出并重新开始。只统计这条条件分支，预测器独占且跨轮保留状态。① k = 4，一位预测器取上次实际方向，求稳态准确率。② k = 5，求一位预测器的稳态准确率，以及两位饱和计数器从 00 起首轮和稳态的准确率。两位计数值在 10、11 时预测 T，实际 T 时加一、N 时减一，边界饱和。",
    en: "Each round resets i to 0. A branch is taken into the body if i ≤ k. The body increments i and returns to the test. Count only this branch. The predictor persists across rounds. For k = 4 find steady-state one-bit accuracy. For k = 5 find steady-state one-bit accuracy and both first-round and steady-state accuracy for a two-bit saturating counter starting at 00. Predict taken at 10 or 11, increment on T and decrement on N.",
    steps: [
      "k = 4 时，i = 0、1、2、3、4 均跳转，i = 5 才退出，序列为 T T T T T N。上一轮以 N 收尾，一位预测器下一轮错首个 T 和最后的 N，准确率 4/6。",
      "k = 5 时，序列变为 T T T T T T N。一位预测器每轮仍错两次，准确率为 5/7。",
      "两位计数器首轮从 00 开始，前两次 T 分别使状态变成 01 和 10，预测都错。其余四个 T 命中，退出的 N 再错一次，首轮命中 4 次，结束状态为 10。",
      "下一轮从 10 开始，第一个 T 就能预测正确。退出时 11 只退到 10，以后每轮都错一次，稳态为 6/7。下表列出 k = 5 时各次预测前的状态。"
    ],
    table: [["i", "实际", "首轮状态", "首轮判断", "稳态状态", "稳态判断"], ["0", "T", "00", "错", "10", "对"], ["1", "T", "01", "错", "11", "对"], ["2", "T", "10", "对", "11", "对"], ["3–5", "T × 3", "11", "全对", "11", "全对"], ["6", "N", "11", "错", "11", "错"]],
    answer: "k = 4 时一位稳态 2/3。k = 5 时一位稳态 5/7，两位首轮 4/7、稳态 6/7。",
    trap: "要数条件分支执行次数，退出测试也算一次。若汇编把判断放在循环尾，或跳转方向相反，应重新列序列。2024 秋原题缺少汇编，本题已明确入口条件。"
  },
  {
    id: "p09", topic: "cache", title: "主频翻倍后，CPI 和执行时间怎样变化？",
    source: "2025 秋 · Quiz 3A · Q1", kind: "小测改编",
    q: "理想 CPI 为 2.5，每条指令取指一次，20% 的指令还访问一次数据。I-Cache 和 D-Cache 缺失率分别为 2% 和 6%，每次缺失额外花 120 个原时钟周期。设缺失代价互不重叠。主频翻倍后，指令数、理想 CPI、缺失率和以秒计的访存延迟均不变。求前后 CPI，并进一步求程序的实际加速比。",
    en: "The ideal CPI is 2.5. Each instruction is fetched once and 20% also make one data access. I-cache and D-cache miss rates are 2% and 6%. Each miss adds 120 original cycles with no overlap. Frequency doubles with unchanged instruction count, ideal CPI, miss rates and absolute miss latency. Find both CPIs and the speedup.",
    steps: [
      "用 1 000 条指令做分母。取指 1 000 次，产生 20 次指令缺失。数据访问 200 次，产生 12 次数据缺失。因此每条指令平均缺失 32/1 000 = 0.032 次。",
      "原额外 CPI = 0.032 × 120 = 3.84，加上理想部分得到 6.34。",
      "周期缩短一半，同样长的物理等待时间现在要计 240 拍。新 CPI = 2.5 + 0.032 × 240 = 10.18。",
      "统一用原周期作时间单位，原来每条指令用 6.34 个单位，现在用 10.18/2 = 5.09 个单位。加速比 = 6.34/5.09 ≈ 1.246。"
    ],
    table: [["指标", "原主频 f", "新主频 2f"], ["缺失代价", "120 拍", "240 拍"], ["缺失贡献 CPI", "3.84", "7.68"], ["总 CPI", "6.34", "10.18"], ["每条指令耗时", "6.34/f", "5.09/f"]],
    answer: "CPI 从 6.34 变为 10.18，程序仍加速约 1.246 倍。",
    trap: "6% 的分母是数据访问次数，需要乘 20%。跨主频比较必须用 IC × CPI / f，单看 CPI 会把快慢关系判反。"
  },
  {
    id: "p10", topic: "cache", title: "正推地址字段，反推 Cache 数据容量",
    source: "2025 秋 · Quiz 3A · Q2、Quiz 3B · Q2(2)", kind: "小测改编",
    q: "两台机器均按字节编址，使用连续的 Tag、Index、Offset 字段，容量只算数据区。甲的主存为 256 B，用最短地址，Cache 为 32 B、块长 4 B、两路组相联。求三个字段的位数，并拆分示例地址 0xAD。乙用 32 位地址，块长 1 KiB，四路组相联，Tag 为 18 位。求组索引位数、组数和数据区容量。",
    en: "Both machines use byte addresses split into contiguous tag, index and offset fields. Exclude metadata. A has 256 B of memory with minimum-width addresses, a 32 B two-way cache and 4 B blocks. Find the fields and decode 0xAD. B uses 32-bit addresses, 1 KiB blocks, four ways and an 18-bit tag. Find the index width, set count and data capacity.",
    steps: [
      "甲的地址长 log₂ 256 = 8 位，块长 4 B，所以低 2 位是 Offset。32/4 = 8 行，按每组 2 行分成 4 组，Index 用 2 位。",
      "甲的 Tag 剩 8 − 2 − 2 = 4 位。0xAD 写成二进制为 1010 1101，按高到低切为 1010 | 11 | 01，因此标记为 0xA、组号为 3、块内偏移为 1。",
      "乙的 Offset 为 log₂ 1 024 = 10 位，Index 为 32 − 18 − 10 = 4 位。可选 16 组，每组 4 行，每行 1 KiB，共 64 KiB。",
      "反向检验乙的分解，64 KiB ÷ (4 × 1 KiB) = 16 组，且 18 + 4 + 10 = 32。"
    ],
    table: [["机器", "Tag", "Index", "Offset", "组数", "数据容量"], ["甲", "4 位", "2 位", "2 位", "4", "32 B"], ["乙", "18 位", "4 位", "10 位", "16", "64 KiB"]],
    answer: "甲为 4 / 2 / 2 位，0xAD 对应第 3 组偏移 1。乙有 4 位组索引、16 组、64 KiB 数据。",
    trap: "组内的路由 Tag 比较选择。把总行数用于计算 Index，会多算 log₂(路数) 位。"
  },
  {
    id: "p11", topic: "cache", title: "同一串地址，直接映射与两路组相联各缺失几次？",
    source: "2024 秋 · Quiz 3B · Q1", kind: "小测改编",
    q: "地址宽 6 位，按字节编址。空 Cache 可容纳 4 行，每行 4 B。依次读十进制地址 0、1、2、16、17、18、3、19。① 直接映射，用 A3、A2 作索引，逐次判断命中情况并分类缺失。② 保持总容量与块长不变，改成两路组相联，用 A2 作索引，再求缺失率。",
    en: "An empty cache holds four 4-byte lines and uses 6-bit byte addresses. Read decimal addresses 0, 1, 2, 16, 17, 18, 3, 19. Trace and classify misses for direct mapping with A3:A2 as the index. Then keep capacity and line size fixed, use two ways with A2 as the index, and compute the miss rate.",
    steps: [
      "先删掉两个块内偏移位，也就是地址整除 4。得到块号序列 0、0、0、4、4、4、0、4，整个程序只碰了两个不同的块。",
      "直接映射的行号为块号 mod 4。两块都去第 0 行，前两次装入各贡献一次冷缺失。地址 3 重访块 0，把块 4 换走，地址 19 又把块 0 换走。",
      "同容量全相联 Cache 能让这两块一直共存，因此最后两次都是冲突缺失。直接映射共 4 次缺失，缺失率 4/8 = 50%。",
      "改成两路后，组号为块号 mod 2。两块仍去第 0 组，但现在各占一路，最后两次都命中。缺失率降到 2/8 = 25%。"
    ],
    table: [["地址", "块号", "直接映射", "第 0 行读后块号", "两路组相联"], ["0", "0", "冷缺失", "0", "冷缺失"], ["1", "0", "命中", "0", "命中"], ["2", "0", "命中", "0", "命中"], ["16", "4", "冷缺失", "4", "冷缺失"], ["17", "4", "命中", "4", "命中"], ["18", "4", "命中", "4", "命中"], ["3", "0", "冲突缺失", "0", "命中"], ["19", "4", "冲突缺失", "4", "命中"]],
    answer: "直接映射有 2 次冷缺失和 2 次冲突缺失，缺失率 50%。两路组相联仅有 2 次冷缺失，缺失率 25%。",
    trap: "冷缺失以块为单位。第一次读取地址 3 时，地址 0 所在的块已经装入过，所以这次缺失不能再算冷缺失。"
  },
  {
    id: "p12", topic: "dram", title: "DRAM 行命中、空行与行冲突的首字延迟",
    source: "2025 秋 · Quiz 3A · Q3", kind: "小测改编",
    q: "在原题的 DRAM 命令概念上增加计时条件。一个 Bank 采用开页策略，tRP = 12 ns、tRCD = 14 ns、CL 对应 10 ns。请求到达时，若有旧行，已满足最短激活时间，可以立即读或预充电。忽略排队、突发传输及其他限制。若目标行已打开、当前没有打开行、打开的是另一行，读到首个数据各要多久？解释 PRE 的作用。",
    en: "Use an open-page DRAM bank with tRP = 12 ns, tRCD = 14 ns and a CAS latency of 10 ns. Any open row can be read or precharged immediately. Ignore queuing, burst duration and all other constraints. Find the time to first data for a row hit, a closed bank and a row conflict. Explain PRE.",
    steps: [
      "行命中时，感应放大器已保存目标行。在 0 ns 发 READ，只等列访问延迟，10 ns 得到首个数据。",
      "没有打开行时，直接 ACT。激活后等 tRCD，在 14 ns 发 READ，首数据出现在 24 ns。",
      "行冲突时，先 PRE 关闭旧行并均衡位线。等 tRP 后于 12 ns 激活目标行，26 ns 发 READ，首数据出现在 36 ns。",
      "激活后，感应放大器将微小电压差放大，并在字线仍然打开时恢复单元中的电荷。PRE 用于关行并准备下次激活。开页策略下，读出首数据前不用再加一次末尾 PRE。"
    ],
    table: [["初态", "命令及时刻（ns）", "首数据"], ["目标行打开", "READ 0", "10 ns"], ["无打开行", "ACT 0 → READ 14", "24 ns"], ["其他行打开", "PRE 0 → ACT 12 → READ 26", "36 ns"]],
    answer: "行命中 10 ns，空行 24 ns，行冲突 36 ns。PRE 负责关行和位线预充电。",
    trap: "“行未命中”可能是空行，也可能是行冲突。只有需要先关闭旧行时，才在首数据路径上加 tRP。"
  },
  {
    id: "p13", topic: "dram", title: "从 1Rx4 读出芯片数量和通道带宽",
    source: "2024 秋 · Quiz 5B · Q4", kind: "小测改编",
    q: "内存标签为 8GB 1Rx4 DDR4-2666P-R。按原题勘误，数据通道每次传输宽 64 bit，不计 ECC 位。求 Rank 数、单颗数据芯片每次传输位数、每个 Rank 的数据芯片数。再按标称 2 666 MT/s 计算单通道理论峰值带宽，按十进制 GB/s 表示。",
    en: "A module is labeled 8GB 1Rx4 DDR4-2666P-R. The data channel is 64 bits wide per transfer, excluding ECC. Find the number of ranks, the bits supplied by each data chip per transfer and the number of data chips per rank. Compute peak single-channel bandwidth at 2,666 MT/s in decimal GB/s.",
    steps: [
      "1R 表示 1 个 Rank。x4 表示每一颗数据芯片在一个传输沿提供 4 bit。被选中的 Rank 内多颗芯片一起驱动数据总线。",
      "每次传输需要 64 bit，所以一个 Rank 需要 64/4 = 16 颗数据芯片。若模块额外提供 ECC 校验位，实际物理颗数还需另算。",
      "每次传输 64/8 = 8 B。2 666 MT/s 表示每秒 2 666 × 10⁶ 次传输，带宽为 2 666 × 10⁶ × 8 = 21.328 × 10⁹ B/s。",
      "也可由约 1 333 MHz 的时钟出发，每周期两个传输沿，得到 1 333 × 2 × 8 MB/s，同样是 21.328 GB/s。"
    ],
    answer: "1 个 Rank，单颗 4 bit，每 Rank 16 颗数据芯片，单通道约 21.33 GB/s。",
    trap: "区分一个时钟周期和一次传输。2666 MT/s 已包含双沿传输，再乘 2 会把带宽翻倍。"
  },
  {
    id: "p14", topic: "multi", title: "两核都读到旧值，SC 和 TSO 各允许哪些结果？",
    source: "2025 秋 · Quiz 4A · Q4、Quiz 4B · Q2", kind: "小测改编",
    q: "共享变量 x、y 初始为 0，寄存器均为私有。两核按表中顺序执行机器级读写，无栅栏。每个地址只有表中的一次写。列出 SC 和 TSO 下所有可能的 (r1, r2, r3, r4)。证明两种模型的差别，并判断若两核都在写后立即插入完整内存栅栏，结果如何改变。",
    en: "Shared x and y start at zero. Registers are private. Run the machine-level operations in the table without fences. List all possible (r1, r2, r3, r4) under SC and TSO. Prove the difference. What changes if both processors insert a full memory fence immediately after their stores?",
    given: [["程序顺序", "P1", "P2"], ["1", "x ← 1", "y ← 2"], ["2", "r1 ← x", "r2 ← y"], ["3", "r3 ← y", "r4 ← x"]],
    steps: [
      "先看本核刚写过的地址。SC 保留程序顺序，TSO 可以从本核待写缓冲区前递。没有其他写者，所以两种模型都必有 r1 = 1、r2 = 2。",
      "只剩互读结果 (r3, r4)。在 SC 下，若 r3 = 0，必有 P1 写 x < P1 读 y < P2 写 y。若 r4 = 0，又有 P2 写 y < P2 读 x < P1 写 x。拼起来形成环，无法安排全局顺序。",
      "其余三种结果都有 SC 见证。P1 全部先做得到 (0,1)，P2 全部先做得到 (2,0)，两核都先完成写再读得到 (2,1)。这些顺序也符合 TSO。",
      "TSO 还可让两次写都留在各自的 FIFO 写缓冲区。读取自身地址时前递，读取对方地址时仍见初值，得到 (0,0)。两核都在写后放完整栅栏时，各自的写必须先全局可见才能执行后续读，这条路径被排除。"
    ],
    table: [["(r1, r2, r3, r4)", "SC", "TSO", "TSO 双栅栏"], ["(1, 2, 0, 0)", "不允许", "允许", "不允许"], ["(1, 2, 0, 1)", "允许", "允许", "允许"], ["(1, 2, 2, 0)", "允许", "允许", "允许"], ["(1, 2, 2, 1)", "允许", "允许", "允许"]],
    answer: "SC 可出现 3 组，TSO 可出现 4 组。仅 (1, 2, 0, 0) 区分两者。两核各加完整栅栏后，此例剩 3 组。",
    trap: "TSO 允许读越过较早的异址写。读本核刚写过的同一地址时，要检查写缓冲区，不能直接返回旧内存值。"
  },
  {
    id: "p15", topic: "multi", title: "MESI 连续读写，追踪总线信号和内存值",
    source: "2025 秋 · Quiz 4A、4B · Q5 ／ 2024 秋 · Quiz 4C · Q5", kind: "小测改编",
    q: "合并三道 MESI 小测并增加连续写。初始 P1、P2 各有一份处于 S 的缓存行，值为 20，P3 为 I，主存值为 20。依次执行 P1 写 100、P1 写 200、P2 读、P3 写 300、P1 读。按小测约定，S 或 I 状态写入均发 BusRdX，M 收到 BusRd 时用 Flush 同时更新主存和请求方。共享者供数用 Flush*，指定 P2 为共享供数方。写回、写分配，无替换。求每步总线信号、三核状态及主存值。",
    en: "Initially P1 and P2 hold a shared line containing 20, P3 is invalid and memory holds 20. Execute P1 write 100, P1 write 200, P2 read, P3 write 300, P1 read. Use BusRdX for writes from S or I. An M owner responds to BusRd with Flush to both memory and requester. P2 supplies shared data via Flush*. Assume write-back, write-allocate and no evictions. Trace bus events, all cache states and memory.",
    steps: [
      "P1 从 S 写入，先用 BusRdX 获得独占写权限。P2 的共享副本失效，P1 写完进入 M，主存仍为 20。P1 再写 200 时已经持有 M，不需要新的总线事务。",
      "P2 读缺失发 BusRd。P1 的 M 副本值为 200，必须提供最新数据。按指定的 Flush 规则，主存和 P2 都收到 200，P1、P2 变为 S。",
      "P3 在 I 状态写缺失，发 BusRdX。P2 用 Flush* 提供干净的共享块，P1、P2 都失效。P3 写入后为 M，主存仍为 200。",
      "P1 最后读缺失，发 BusRd。P3 用 Flush 交出 300 并转为 S。此时 P1 也为 S，主存更新到 300，P2 仍为 I。"
    ],
    table: [["操作", "总线", "P1", "P2", "P3", "主存"], ["初始", "—", "S 20", "S 20", "I", "20"], ["P1 写 100", "BusRdX", "M 100", "I", "I", "20"], ["P1 写 200", "—", "M 200", "I", "I", "20"], ["P2 读", "BusRd + Flush", "S 200", "S 200", "I", "200"], ["P3 写 300", "BusRdX + Flush*", "I", "I", "M 300", "200"], ["P1 读", "BusRd + Flush", "S 300", "I", "S 300", "300"]],
    answer: "P2 读到 200，P1 最后读到 300。最终状态为 (S, I, S)，主存为 300。",
    trap: "有些实现把 S → M 的升级请求单列为 BusUpgr。小测把该情形也记为 BusRdX。写回缓存进入 M 时不要求同步改写主存。"
  },
  {
    id: "p16", topic: "ext", title: "页级 FTL 的表大小、重建时间与优化",
    source: "2024 / 2025 秋 · 本科期末简答样题 ／ 2025 秋 · Quiz 4B · Q4", kind: "样题改编",
    q: "SSD 按页建立逻辑到物理地址映射，每页 4 KiB，每项 4 B，不计额外预留空间。① 求 128 GiB SSD 的映射表大小。② 容量改为 256 GiB，启动时要读每一页的元数据重建映射。每页读取 20 μs，两个通道均分页面且可同时工作，每个通道内串行。求表大小和理想重建时间。③ 分析页级映射的优缺点，并给出优化方案。",
    en: "An SSD uses page-level logical-to-physical mapping with 4 KiB pages and 4-byte entries. Ignore spare capacity. Size the table for 128 GiB. Repeat for 256 GiB and estimate startup time if all page metadata must be read at 20 μs per page on two balanced parallel channels with serial reads per channel. Discuss trade-offs and optimizations.",
    steps: [
      "每个逻辑页对应一个映射项。128 GiB = 2³⁷ B，4 KiB = 2¹² B，共 2²⁵ 项。表大小 = 2²⁵ × 4 B = 2²⁷ B = 128 MiB。",
      "容量翻倍后页数为 2²⁶ = 67 108 864，映射表有 2²⁸ B，即 256 MiB。两通道只影响访问时间，不改变总项数。",
      "每通道扫描 33 554 432 页。总用时为 33 554 432 × 20 μs = 671.08864 s ≈ 11.18 min。若按整数分钟作答，约为 11 分钟。",
      "页级映射可把某个逻辑页的更新写到任意空闲物理页，减少小写入引发的整块搬迁。代价是映射表大，掉电恢复时可能要扫描大量元数据。",
      "内存紧张时可把完整表放在闪存，只在 DRAM 缓存热点映射页，代价是未命中时需要额外读取。若目标是缩短启动时间，可保存一致的检查点并记录增量更新，恢复时只重放检查点之后的日志。"
    ],
    table: [["容量", "页数", "映射表", "两通道扫描"], ["128 GiB", "2²⁵", "128 MiB", "题目未要求"], ["256 GiB", "2²⁶", "256 MiB", "约 671.09 s"]],
    answer: "128 GiB 时映射表为 128 MiB。256 GiB 时为 256 MiB，理想全盘扫描约 11.18 分钟。",
    trap: "重建时扫描的是数据页的页外元数据。若误用“映射表字节数 ÷ 4 KiB”去算读次数，会低估 1 024 倍。"
  },
  {
    id: "p17", topic: "ext", title: "RAID 4 与 RAID 5 的随机小写瓶颈",
    source: "2025 秋 · Quiz 5B · Q3 ／ 2024 秋 · Quiz 5B · Q3", kind: "小测改编",
    q: "N 块相同的 SSD 各可完成 R 次单块随机 I/O 每秒，读写成本相同。假设健康阵列、请求均匀、并发充分，无缓存和合并，每次随机写只更新一个数据块，走读改写流程。分别推导 RAID 4 和 RAID 5 在纯随机读、纯随机写时的理想主机 IOPS 上限，并代入 N = 6、R = 10 000。",
    en: "Each of N identical SSDs serves R random single-block I/Os per second at equal read and write cost. Assume healthy arrays, uniform requests, ample concurrency, no caching or coalescing, and read-modify-write for every single-block update. Derive the host IOPS limits for pure random reads and pure random writes on RAID 4 and RAID 5. Evaluate N = 6 and R = 10,000.",
    steps: [
      "健康阵列读一个数据块只需一次物理读。RAID 4 的专用校验盘不分担读数据，得到 (N − 1)R。RAID 5 的校验位置轮换，各盘都有数据块，随机读均摊到 N 盘，得到 NR。",
      "小写走读改写，要读旧数据、读旧校验、写新数据、写新校验。一次主机写占用四次物理 I/O，其中两次访问校验块。",
      "RAID 4 的所有校验访问都落在同一块盘，每次写用它两次，所以写上限是 R/2。数据盘一侧能提供 (N − 1)R/2，不是本例的限制因素。",
      "RAID 5 把校验压力也摊开。总预算 NR 次物理 I/O 每秒，除以 4 得到 NR/4 次主机写每秒。代入 6 盘后，写能力为 60 000/4 = 15 000 IOPS。"
    ],
    table: [["阵列", "随机读上限", "随机写上限", "读 IOPS", "写 IOPS"], ["RAID 4", "(N − 1)R", "R/2", "50 000", "5 000"], ["RAID 5", "NR", "NR/4", "60 000", "15 000"]],
    answer: "RAID 4 读 50 000、写 5 000 IOPS。RAID 5 读 60 000、写 15 000 IOPS。",
    trap: "四次物理 I/O 是小写的总工作量，还要检查是否集中到同一盘。整条带写可以直接重算校验，不适用这里的四次访问模型。"
  },
  {
    id: "p18", topic: "pipe", title: "讨论题怎样写出三种并行设计的取舍？",
    source: "2024 / 2025 秋 · 本科期末讨论样题", kind: "样题改编",
    q: "从处理器利用并行性提升性能的设计中选三种。每种解释它怎样提高性能、会增加什么代价，并举出一种收益受限的工作负载。最后说明如何在固定功耗预算下验证优化有效。",
    en: "Discuss three processor designs that exploit parallelism. For each, explain the performance mechanism, one cost and a workload that limits its benefit. Finally, explain how to verify the improvement under a fixed power budget.",
    steps: [
      "超标量多发射。增加取指、译码、发射带宽和执行端口，让独立指令在同一拍并行执行。为此要付出更多端口、旁路连线和仲裁功耗。若下一次访问地址依赖上一次 Load 的结果，额外端口很难用满。",
      "乱序执行。把更多未完成指令放入窗口，让就绪的独立计算越过长延迟操作。代价是维护重命名表、保留站、唤醒选择逻辑和 ROB。若所有在途指令都依赖同一次缺失，扩大窗口也未必有效。",
      "多核线程级并行。把可独立执行的数据分片交给不同核心，同时处理更多任务。代价包含同步、缓存一致性通信和共享带宽竞争。若只有 80% 的工作可并行，即使核心数无限且没有额外开销，整体加速也不超过 1/0.2 = 5 倍。",
      "公平验证要固定输入、正确性标准和功耗上限。测同一任务的端到端时间或同一时间完成的任务数，再看 IPC、执行端口利用率、失速比例或内存带宽解释结果。若频率因功耗限制下降，仅凭 IPC 提高还不能下结论。"
    ],
    table: [["方案", "并行机会", "主要代价", "收益受限时"], ["超标量", "同拍独立指令", "端口与旁路", "依赖链很长"], ["乱序执行", "跨停顿寻找就绪工作", "窗口和唤醒逻辑", "窗口内全在等待"], ["多核", "独立线程", "同步与共享资源", "串行比例高"]],
    answer: "示范答案可选超标量、乱序执行、多核。每项都写清并行机会、硬件或运行成本、限制条件，并用同功耗下的时间或吞吐量验证。",
    trap: "只写“增加资源、加快速度”难以说明设计取舍。要点出哪一项资源变贵，以及哪类依赖或瓶颈使额外并行度无法兑现。"
  }
];
