window.CHOICES = [
  {
    "id": "c01",
    "topic": "perf",
    "title": "不同指令的平均 IPC",
    "source": "2024 秋 · Quiz 1A · Q2",
    "kind": "小测改编",
    "q": "某程序的 ALU、Load、Store、Branch 分别占动态指令数的 40%、30%、20%、10%，各类 IPC 依次为 1、0.2、0.25、0.5。各类周期开销可相加，全程序的 IPC 约为多少？",
    "en": "ALU, load, store and branch instructions account for 40%, 30%, 20% and 10% of the dynamic instruction count. Their IPCs are 1, 0.2, 0.25 and 0.5. Assuming additive cycle costs, what is the overall IPC?",
    "options": [
      "0.560",
      "2.900",
      "0.4875",
      "0.345"
    ],
    "optionsEn": [
      "0.560",
      "2.900",
      "0.4875",
      "0.345"
    ],
    "answer": 3,
    "why": [
      "直接拿指令数占比加权 IPC，误把指令占比当成时间占比。",
      "这是每条指令平均消耗的周期数，即 CPI。",
      "这是四类 IPC 的简单平均，忽略了指令数量和各类耗时的差异。",
      "100 条指令合计耗时 290 周期，IPC = 100/290 ≈ 0.345。"
    ],
    "steps": [
      "设程序恰好执行 100 条指令，用各类指令数除以对应 IPC 求周期数。",
      "总周期数 = 40/1 + 30/0.2 + 20/0.25 + 10/0.5 = 290。最后用总指令数除以总周期数。"
    ],
    "trap": "按指令占比加权的是 CPI。要直接加权 IPC，权重应为各类所用的周期占比。"
  },
  {
    "id": "c02",
    "topic": "perf",
    "title": "局部性能与整体加速",
    "source": "2024 秋 · Quiz 1B · Q2",
    "kind": "小测改编",
    "q": "某段代码原本占总耗时的 60%。优化后这段代码的性能提升 50%，其余代码耗时不变。整个程序的性能提升百分之几？",
    "en": "A region accounts for 60% of the original execution time. Its performance improves by 50%, with the rest unchanged. What is the percentage increase in overall performance?",
    "options": [
      "25%",
      "20%",
      "30%",
      "42.86%"
    ],
    "optionsEn": [
      "25%",
      "20%",
      "30%",
      "42.86%"
    ],
    "answer": 0,
    "why": [
      "新耗时是原来的 0.8 倍，性能变为 1/0.8 = 1.25 倍。",
      "20% 是总时间减少的比例，题目问的是性能增幅。",
      "直接算 60% × 50% 忽略了耗时和性能互为倒数。",
      "这个结果要求局部耗时减半，即局部加速 2 倍。"
    ],
    "steps": [
      "把原总时间归一化为 1。局部性能提高 50% 对应局部加速比 1.5。",
      "新总时间 = 0.4 + 0.6/1.5 = 0.8。整体性能增幅 = (1/0.8 − 1) × 100%。"
    ],
    "trap": "注意 performance increases by 50% 与 execution time decreases by 50% 的区别。"
  },
  {
    "id": "c03",
    "topic": "perf",
    "title": "多部件 Amdahl 定律",
    "source": "2025 秋 · Quiz 1A · Q3",
    "kind": "小测改编",
    "q": "三个互不重叠的部分分别可加速 30、20、10 倍。前两部分各占原总时间的 30%，其他开销不变。若总加速比恰好为 10，第三部分原时间占比应是多少？",
    "en": "Three disjoint regions speed up by factors of 30, 20 and 10. The first two each take 30% of the original time. Everything else is unchanged. What original fraction must the third region occupy for a 10× overall speedup?",
    "options": [
      "30%",
      "13/36",
      "32.5%",
      "40%"
    ],
    "optionsEn": [
      "30%",
      "13/36",
      "32.5%",
      "40%"
    ],
    "answer": 1,
    "why": [
      "代入得到新总时间 0.155，达不到 10 倍加速。",
      "13/36 ≈ 36.11%，代入得到新总时间 0.1。",
      "32.5% 是第三部分要节省的原总时间比例，优化后仍需执行这部分工作。",
      "这会让未优化部分为零，新总时间为 0.065，总加速比超过 10。"
    ],
    "steps": [
      "设原总时间为 1，第三部分占 x。未优化部分占 1 − 0.3 − 0.3 − x = 0.4 − x。",
      "列式 0.4 − x + 0.3/30 + 0.3/20 + x/10 = 0.1。解得 0.9x = 0.325，所以 x = 13/36。"
    ],
    "trap": "增加第三部分的占比时，未优化部分的占比要同步减小。"
  },
  {
    "id": "c04",
    "topic": "perf",
    "title": "补码溢出与无符号进位",
    "source": "2025 秋 · Quiz 1B · Q3",
    "kind": "小测改编",
    "q": "32 位加法器中，C₃₀ 是送入最高位的进位，C₃₁ 是最高位的进位输出。按“有符号加法溢出、无符号加法溢出”的顺序，正确的判据是哪一组？",
    "en": "In a 32-bit adder, C₃₀ is the carry into the sign bit and C₃₁ is the carry out. Which pair detects signed two’s-complement overflow and unsigned overflow, respectively?",
    "options": [
      "C₃₁，C₃₁ ⊕ C₃₀",
      "C₃₁，C₃₀",
      "C₃₁ ⊕ C₃₀，C₃₁",
      "C₃₁ ∨ C₃₀，C₃₁"
    ],
    "optionsEn": [
      "C₃₁, C₃₁ ⊕ C₃₀",
      "C₃₁, C₃₀",
      "C₃₁ ⊕ C₃₀, C₃₁",
      "C₃₁ ∨ C₃₀, C₃₁"
    ],
    "answer": 2,
    "why": [
      "两种判据的次序恰好相反。",
      "进到最高位的进位仍在 32 位结果范围内，无法单独指示无符号溢出。",
      "最高位的输入、输出进位不等时有符号溢出。最高位产生进位时无符号溢出。",
      "两处进位同时为 1 时，或运算会误报有符号溢出。"
    ],
    "steps": [
      "用 4 位类比。0111 + 0001 = 1000，最高位进 1 出 0。按补码解释，7 + 1 超出范围。",
      "1111 + 0001 = 1 0000，最高位进 1 出 1。补码下 −1 + 1 正常，无符号下 15 + 1 溢出。"
    ],
    "trap": "题中 C 的下标表示产生进位的位号。先确认最高位的进位输入和输出分别叫什么。"
  },
  {
    "id": "c05",
    "topic": "perf",
    "title": "RISC 与 CISC 的设计取舍",
    "source": "2024 / 2025 秋 · 本科期末样题 · 单选",
    "kind": "样题改编",
    "q": "按经典教材对两类指令集的比较，下列哪项说法有误？只比较指令集对实现的基本要求，不比较具体芯片的晶体管总数。",
    "en": "In the textbook comparison of RISC and CISC, which statement is incorrect? Consider the demands of the ISA itself, independent of a particular chip implementation.",
    "options": [
      "RISC 通常采用较少的指令格式。",
      "RISC 通常提供较少的寻址模式。",
      "RISC 的规则编码通常会让基本指令译码更加复杂。",
      "典型的 load/store 设计让整型加法从寄存器取得两个源操作数。"
    ],
    "optionsEn": [
      "RISC typically uses fewer instruction formats.",
      "RISC typically offers fewer addressing modes.",
      "The regular encoding of RISC instructions typically makes basic instruction decoding more complex.",
      "In a typical load/store design, an integer ADD instruction takes both source operands from registers."
    ],
    "answer": 2,
    "why": [
      "较少且规则的格式方便复用字段提取逻辑。",
      "限制寻址模式有助于简化有效地址计算。",
      "规则字段便于并行提取操作码和寄存器号，通常有利于简化译码。",
      "例如 RISC-V 的 add 使用两个源寄存器。若数据在内存中，先用 load 读入。"
    ],
    "steps": [
      "先把考查范围限定在 ISA。指令格式、寻址模式和操作数位置都属于程序可见的约定。",
      "再看实现代价。规则编码减少识别和拆解指令的分支情况。现代乱序核的复杂性还来自预测、调度和存储层次。"
    ],
    "trap": "区分指令集的编码复杂度与整颗处理器的实现复杂度。"
  },
  {
    "id": "c06",
    "topic": "pipe",
    "title": "流水线延迟与稳态吞吐量",
    "source": "2024 秋 · Quiz 1B · Q5",
    "kind": "小测改编",
    "q": "五段逻辑的耗时依次是 1.0、0.6、0.9、1.2、0.4 ns。忽略段间寄存器开销和冒险。单发射五级流水线的单条指令延迟和稳态吞吐量分别约为多少？",
    "en": "The five logic stages take 1.0, 0.6, 0.9, 1.2 and 0.4 ns. With no latch overhead or hazards, what are the latency and steady-state throughput of a single-issue five-stage pipeline?",
    "options": [
      "6.0 ns，0.833 条/ns",
      "4.1 ns，0.833 条/ns",
      "1.2 ns，0.833 条/ns",
      "6.0 ns，0.167 条/ns"
    ],
    "optionsEn": [
      "6.0 ns, 0.833 instructions/ns",
      "4.1 ns, 0.833 instructions/ns",
      "1.2 ns, 0.833 instructions/ns",
      "6.0 ns, 0.167 instructions/ns"
    ],
    "answer": 0,
    "why": [
      "每条指令要走 5 拍，每拍 1.2 ns。流水线填满后，每拍都能完成 1 条。",
      "4.1 ns 是所有逻辑耗时之和，对应题设中的单周期实现。",
      "1.2 ns 是两条连续完成的指令之间的时间间隔。",
      "1/6 忽略了不同指令可以重叠执行。"
    ],
    "steps": [
      "时钟周期由最慢的段决定，T = max(1.0, 0.6, 0.9, 1.2, 0.4) = 1.2 ns。",
      "一条指令从进入到离开需 5T。连续执行 n 条指令需 (n + 4)T，n 很大时吞吐量趋于 1/T。"
    ],
    "trap": "流水线可以提高吞吐量，同时拉长单条指令的执行时间。"
  },
  {
    "id": "c07",
    "topic": "pipe",
    "title": "分支比较器提前到 ID",
    "source": "2025 秋 · Quiz 1B · Q5(2)",
    "kind": "小测改编",
    "q": "五级流水线中，add x7, x6, x10 后紧跟 beq x22, x7, L1。分支在 ID 比较，add 在 EX 末产生结果，下一拍可前递到 ID，无同拍 EX→ID 通路。仅计算 x7 相关引起的停顿，需要几拍？",
    "en": "In a five-stage pipeline, add x7, x6, x10 is followed by beq x22, x7, L1. The branch compares in ID. The add result is available at the end of EX and can be forwarded to ID in the next cycle only. How many data stalls does x7 cause?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "optionsEn": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 1,
    "why": [
      "若分支到 EX 才用数，常规前递可能使停顿为零。本题提前在 ID 用数。",
      "让 beq 在 ID 多等一拍，下拍即可使用 EX 的结果。",
      "有到 ID 的前递，毋须等 add 到 WB。",
      "只统计 x7 的数据相关，不能再累计取指等待分支的控制代价。"
    ],
    "steps": [
      "令 add 在第 3 拍进入 EX，此时 beq 恰好在 ID 需要 x7。结果要等第 3 拍末才能产生。",
      "第 4 拍，add 进入 MEM，beq 通过前递得到 x7 并完成比较，晚了 1 拍。"
    ],
    "trap": "提前判断分支缩短了控制路径，同时把操作数的使用时刻提前了。"
  },
  {
    "id": "c08",
    "topic": "pipe",
    "title": "相邻两条 Load 的前递",
    "source": "2024 秋 · Quiz 2A · Q1(2)",
    "kind": "小测改编",
    "q": "经典 IF–ID–EX–MEM–WB 单发射流水线依次执行 ld x5, 0(x19) → ld x6, 0(x22) → add x7, x5, x6。Load 数据在 MEM 末可用，add 在 EX 开始用数。具有完整常规前递，访存均命中。共需插入几个气泡？",
    "en": "A single-issue IF–ID–EX–MEM–WB pipeline runs ld x5, 0(x19), then ld x6, 0(x22), then add x7, x5, x6. Loads return at the end of MEM and add needs both inputs at the start of EX. With full conventional forwarding and cache hits, how many bubbles are needed?",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "optionsEn": [
      "0",
      "2",
      "3",
      "1"
    ],
    "answer": 3,
    "why": [
      "第二条 Load 与使用者紧邻，两者原定在同一拍分别处于 MEM 与 EX，结果来不及。",
      "第一条 Load 与 add 已经隔了一条指令，不能为两个源各算一拍停顿。",
      "数据可以前递，无需等两条 Load 都写回后再译码。",
      "让 add 的 EX 从第 5 拍推迟到第 6 拍，两个操作数都能及时到达。"
    ],
    "steps": [
      "设第一条 Load 于第 1 拍取指。两条 Load 分别在第 4、5 拍末完成 MEM。",
      "add 本应于第 5 拍初进入 EX。冻结 IF/ID 一拍并向 EX 插入一个气泡，即可在第 6 拍初使用 x6。"
    ],
    "trap": "判断相关是否引起停顿，要看生产时刻和使用时刻。转发无法把拍末的数据送回同一拍的开头。"
  },
  {
    "id": "c09",
    "topic": "pipe",
    "title": "超流水、超标量与 VLIW",
    "source": "2025 秋 · Quiz 2A · Q2",
    "kind": "小测改编",
    "q": "一台单发射处理器把原来每个流水级都细分为两级，未增加发射端口或并行执行通道。关于这种改造及其与其他技术的关系，哪项成立？",
    "en": "A single-issue processor splits each pipeline stage in two without adding issue ports or parallel lanes. Which statement correctly describes the change and its relation to other techniques?",
    "options": [
      "每个新时钟周期都可发射两条指令。",
      "这属于加深流水线，仍然可以进一步采用超标量设计。",
      "这已成为由编译器打包多个并行操作的 VLIW。",
      "只有支持乱序执行，才能在一个周期内发射多条指令。"
    ],
    "optionsEn": [
      "The processor can issue two instructions per new clock cycle.",
      "The pipeline is now deeper. The processor could also be made superscalar.",
      "The processor now uses VLIW, with the compiler bundling multiple parallel operations into a single instruction.",
      "Issuing multiple instructions per cycle requires out-of-order execution."
    ],
    "answer": 1,
    "why": [
      "切细阶段有机会缩短周期，但没有增加每周期发射槽。",
      "深度决定一条指令经历多少流水级，宽度决定每拍可同时发射几条。两者可以组合。",
      "VLIW 涉及多操作的静态打包，单纯调整硬件阶段没有改变指令编码。",
      "顺序多发射也可在同拍发出相邻且独立的多条指令。"
    ],
    "steps": [
      "先问每拍最多能发几条。原来是 1，发射端口未增加，改造后仍为 1。",
      "再问每秒能发几条。若分段更均衡且额外开销小，时钟频率可能提高。"
    ],
    "trap": "对照单位看题。每秒发射数可能增加，每周期发射数未必增加。"
  },
  {
    "id": "c10",
    "topic": "pipe",
    "title": "双发射调度的最短周期",
    "source": "2024 秋 · Quiz 2B · Q5",
    "kind": "小测改编",
    "q": "指令顺序为 A、B、C、D、E、F、G。仅有 A→B、D→E、F→G 三条依赖，最小发射间隔分别为 4、1、1 拍。每拍最多发射两条，功能单元充足。第 1 拍开始发射，顺序与乱序两种方式最早分别在哪一拍发完？",
    "en": "Instructions A through G have only three dependencies (A→B, D→E and F→G) with minimum issue distances of 4, 1 and 1 cycles. Issue width is two, with sufficient functional units. Starting in cycle 1, when does the last instruction issue under in-order and out-of-order issue, respectively?",
    "options": [
      "第 8 拍，第 5 拍",
      "第 7 拍，第 4 拍",
      "第 8 拍，第 4 拍",
      "第 9 拍，第 6 拍"
    ],
    "optionsEn": [
      "cycle 8, cycle 5",
      "cycle 7, cycle 4",
      "cycle 8, cycle 4",
      "cycle 9, cycle 6"
    ],
    "answer": 0,
    "why": [
      "两种排程都能达到这组下界。顺序发射会被 B 挡住，乱序发射可以先安排独立工作。",
      "排到第 4 拍仍无法发射 B。顺序发射还需满足两组相邻依赖。",
      "乱序发射受 A→B 的真实依赖约束，不能只按 7/2 向上取整。",
      "最小间隔为 4 时，从第 1 拍到第 5 拍已满足要求。"
    ],
    "steps": [
      "顺序发射时，第 1 拍发 A，第 2 至 4 拍空闲，第 5 拍发 B+C，第 6 拍发 D，第 7 拍发 E+F，第 8 拍发 G。第 6 拍不能同时发 D、E。",
      "乱序发射时，第 1 拍发 A+D，第 2 拍发 E+F，第 3 拍发 C+G，第 4 拍空闲，第 5 拍发 B。B 最早第 5 拍发射，因此此排程已经最优。"
    ],
    "trap": "题目问最后一条发射的时刻。不要额外加上执行延迟或写回时间。"
  },
  {
    "id": "c11",
    "topic": "ooo",
    "title": "重命名后的物理寄存器数",
    "source": "2025 秋 · Quiz 2A · Q5",
    "kind": "小测改编",
    "q": "依次执行 mul r6, r4, r5 → sub r4, r6, r5 → add r5, r4, r6。r4、r5 的初值各有独立物理寄存器。三个目的均分配全新寄存器，期间不回收。重命名后的三条指令显式引用了多少个不同的物理寄存器？",
    "en": "Rename mul r6, r4, r5, then sub r4, r6, r5, then add r5, r4, r6. The initial r4 and r5 have distinct physical registers. Each destination gets a fresh register with no reuse. How many distinct physical names appear in the renamed instructions?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "optionsEn": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": 3,
    "why": [
      "3 是新分配的目的寄存器数量，未计入第一条指令的两个源。",
      "r4 和 r5 的旧值都曾被实际读取，两个都要计入。",
      "原来的 r6 在第一次读取前就被覆盖，没有作为这三条指令的源出现。",
      "两个初始源加三个新目的，共五个不同的物理名。"
    ],
    "steps": [
      "设原 r4、r5 为 p1、p2。第一条重命名为 mul p3, p1, p2。",
      "后两条依次为 sub p4, p3, p2 和 add p5, p4, p3。把所有操作数取并集，得到 p1 至 p5。"
    ],
    "trap": "分清三种问法。新分配数、指令中出现的物理名总数和系统仍占用的寄存器数，口径各不相同。"
  },
  {
    "id": "c12",
    "topic": "ooo",
    "title": "Tomasulo 与 ROB 的阶段顺序",
    "source": "2025 秋 · Quiz 2A · Q4",
    "kind": "小测改编",
    "q": "在课件的经典 Tomasulo + ROB 模型中，Issue 指按程序顺序从指令队列分配保留站及 ROB 项。关于后续执行与提交，哪项正确？",
    "en": "In the textbook Tomasulo + ROB model, issue allocates reservation stations and ROB entries in program order. Which statement about execution and commit is correct?",
    "options": [
      "只要结果准备好，就可越过 ROB 队首直接提交。",
      "执行与提交都必须保持程序顺序。",
      "就绪的年轻指令可以先执行，但须等更老的指令提交后才能提交。",
      "写回 ROB 项与更新体系结构状态一定发生在同一拍。"
    ],
    "optionsEn": [
      "An instruction can bypass the head of the ROB and commit as soon as its result is ready.",
      "Both execution and commit must follow program order.",
      "A ready younger instruction may execute before older instructions but must commit after them.",
      "Writing a result to a ROB entry and updating architectural state always occur in the same cycle."
    ],
    "answer": 2,
    "why": [
      "年轻指令可先完成，遇到更老指令的异常时仍可能被撤销。",
      "保留站允许操作数就绪的指令先执行，顺序限制主要施加在提交端。",
      "ROB 保存已完成但尚未提交的结果，按队列顺序使其生效。",
      "写回只是标记结果可用，前面有未完成项时结果可能等待多拍。"
    ],
    "steps": [
      "设最老指令是长时延除法，后面有独立加法。加法可以先算完，结果进入自己的 ROB 项。",
      "若除法发生异常，年轻加法必须可撤销。因而提交从队首按序进行，维护精确异常。"
    ],
    "trap": "有些教材用 issue 表示从调度队列送往执行单元。先确认题目给出的阶段定义。"
  },
  {
    "id": "c13",
    "topic": "ooo",
    "title": "CDC 6600 记分牌",
    "source": "2025 秋 · Quiz 2B · Q4",
    "kind": "小测改编",
    "q": "按经典 CDC 6600 Scoreboard 的四阶段划分，Issue 为分配功能单元，Read Operands 为取得源值。下面哪项描述正确？",
    "en": "In the classic CDC 6600 scoreboard, issue reserves a functional unit and the read-operands stage obtains source values. Which statement is correct?",
    "options": [
      "分配功能单元时可跳过被阻塞的老指令。",
      "按序发射，指令可乱序进入执行并乱序写回。",
      "只要有空闲功能单元，WAW 就不会阻止发射。",
      "年轻指令算完后，即使老指令尚未读取同名源，也可以直接写回。"
    ],
    "optionsEn": [
      "The issuer can skip a stalled older instruction when allocating functional units.",
      "Instructions issue in order but may begin execution and write back out of order.",
      "A WAW hazard cannot block issue if a suitable functional unit is available.",
      "A younger instruction can write back as soon as it finishes, even if an older instruction has yet to read the same register as a source."
    ],
    "answer": 1,
    "why": [
      "经典记分牌按序检查下一条待发射指令，队首被阻塞会影响后续发射。",
      "源操作数就绪时间和执行延迟各异，执行及写回顺序可以不同于发射顺序。",
      "一个目的寄存器仍有未完成的写者时，另一个同名写者要等待。",
      "这会覆盖老指令尚未读取的值，记分牌会因 WAR 而推迟写回。"
    ],
    "steps": [
      "依次检查四个阶段。发射时查结构冲突和 WAW，读操作数时等 RAW。",
      "执行结束后还要检查 WAR，确保更老的读者已经取得旧值，才能写结果。"
    ],
    "trap": "顺序发射并不要求顺序完成。也不要把经典记分牌的写回直接等同于 ROB 的按序提交。"
  },
  {
    "id": "c14",
    "topic": "ooo",
    "title": "重命名能消除的依赖",
    "source": "2025 秋 · Quiz 2B · Q5",
    "kind": "小测改编",
    "q": "I1 产生 r1，I2 使用这个 r1 生成 r2，I3 随后又写 r1。采用经典 Tomasulo 标签重命名后，哪项约束仍必须满足？",
    "en": "I1 produces r1, I2 consumes that value to produce r2, and I3 writes r1 again. With classical Tomasulo tag renaming, which constraint must still hold?",
    "options": [
      "I3 必须等 I1 完成写回，才能写自己的结果。",
      "I3 必须等 I2 读到旧 r1，才能产生新 r1。",
      "I2 必须拿到 I1 的结果，才能用它计算 r2。",
      "I2 必须等待 I1 把结果提交到体系结构寄存器后才能执行。"
    ],
    "optionsEn": [
      "I3 must wait for I1 to write back before writing its own result.",
      "I3 must wait for I2 to read the old value of r1 before producing the new value.",
      "I2 must obtain the result of I1 before it can use that value to compute r2.",
      "I2 must wait for I1 to commit its result to the architectural register file before it can execute."
    ],
    "answer": 2,
    "why": [
      "I1 和 I3 可以使用不同的目的标签，WAW 名相关得以消除。",
      "I2 保留了 I1 的生产者标签，I3 的新标签不会破坏它要读的值，WAR 可以消除。",
      "I1→I2 是 RAW 真相关。即使换了物理名，计算仍需同一份数据。",
      "结果可通过公共数据总线转发给等待者，无须等到体系结构提交。"
    ],
    "steps": [
      "先给 I1 的 r1 贴标签 t1。I2 记录源标签 t1，再为 I3 的 r1 生成另一标签 t3。",
      "I3 可以先完成，I2 仍然只接受 t1 对应的结果。标签消除了名字冲突，保留了数据流。"
    ],
    "trap": "RAW 是后读依赖前写。即使题目把“读后写、写后读”翻译得含糊，也可以直接画生产者和使用者。"
  },
  {
    "id": "c15",
    "topic": "branch",
    "title": "按汇编数分支次数",
    "source": "2025 秋 · Quiz 2B · Q1",
    "kind": "小测改编",
    "q": "每轮将 s1 置 0，先测试 bge a5, s1, body，其中 a5 = 4。每次进 body 后 s1 加一再测试，退出后重新开始。只统计这条 bge，使用独占的 1 位上次结果预测器。稳态准确率是多少？",
    "en": "Each round starts with s1 = 0 and tests bge a5, s1, body with a5 = 4. The body increments s1 and returns to the test. The round restarts on exit. For this bge alone, what steady-state accuracy does a private 1-bit last-outcome predictor achieve?",
    "options": [
      "2/3",
      "5/6",
      "3/5",
      "4/5"
    ],
    "optionsEn": [
      "2/3",
      "5/6",
      "3/5",
      "4/5"
    ],
    "answer": 0,
    "why": [
      "每轮有 6 次判断，只有 s1 = 1、2、3、4 时预测正确。",
      "单比特预测器在上一轮退出后记住 N，下一轮的第一次 T 也会错。",
      "分母 5 只计了进入循环体的次数，遗漏退出检查。",
      "4 次命中没错，但动态执行 bge 的次数为 6。"
    ],
    "steps": [
      "bge 检查 4 ≥ s1。取值 0 至 5 依次产生 T T T T T N，退出测试也执行一次。",
      "上一轮末尾为 N，本轮预测为 N T T T T T。首尾各错一次，命中 4/6。"
    ],
    "trap": "以条件分支的实际执行次数为分母。跳回测试位置的无条件跳转不计入本题。"
  },
  {
    "id": "c16",
    "topic": "branch",
    "title": "两位饱和计数器的稳态",
    "source": "2025 秋 · Quiz 2A · Q1",
    "kind": "小测改编",
    "q": "某条分支反复出现 T T T T T T N。2 位饱和计数器初始为 00，00/01 预测 N，10/11 预测 T，实际 T 加一、N 减一，边界饱和。长期准确率趋向多少？",
    "en": "A branch repeats T T T T T T N. Its 2-bit saturating counter starts at 00. States 00 and 01 predict N, while 10 and 11 predict T. T increments and N decrements the counter. What is the limiting accuracy?",
    "options": [
      "6/7",
      "5/7",
      "4/7",
      "1"
    ],
    "optionsEn": [
      "6/7",
      "5/7",
      "4/7",
      "1"
    ],
    "answer": 0,
    "why": [
      "稳定后每轮以 10 开始，六次 T 都猜对，末尾 N 猜错。",
      "这是同一串结果使用单比特预测器时的稳态准确率。",
      "这是第一次从 00 启动时的准确率，包含两次预热失误。",
      "每轮末尾的 N 仍会误判，饱和计数器不会自动学会整段周期。"
    ],
    "steps": [
      "第一轮前两次 T 让状态从 00 经 01 到 10，接着进入 11。末尾 N 让状态回到 10。",
      "之后每轮，10 遇到 T 回到 11，单次 N 无法翻转预测方向，只有退出时出错。"
    ],
    "trap": "先预测，再用真实结果更新。题干问长期极限时，冷启动的有限次错误会被摊薄。"
  },
  {
    "id": "c17",
    "topic": "branch",
    "title": "推测执行与可见状态",
    "source": "2025 秋 · Quiz 5B · Q4",
    "kind": "小测改编",
    "q": "在 Spectre V1 的课堂模型中，处理器发现条件分支预测错误后，撤销了错误路径上的指令。为什么仅靠按序提交仍不足以保证机密性？",
    "en": "In the classroom model of Spectre V1, the processor squashes wrong-path instructions after detecting a conditional branch misprediction. Why is in-order commit alone insufficient for confidentiality?",
    "options": [
      "错误路径一定会把结果提交到体系结构寄存器。",
      "ROB 只能维护缓存状态，无法维护程序可见的寄存器状态。",
      "只要分支预测准确率超过一半，存储权限检查就会失效。",
      "被撤销的指令可能已改变缓存等微体系结构状态，并影响后续访问时延。"
    ],
    "optionsEn": [
      "Wrong-path instructions always commit their results to architectural registers.",
      "The ROB can maintain only cache state and cannot preserve program-visible register state.",
      "Memory permission checks fail whenever branch prediction accuracy exceeds 50%.",
      "Squashed instructions may have changed microarchitectural state, such as cache contents, affecting subsequent access times."
    ],
    "answer": 3,
    "why": [
      "错误路径的结果可以在提交前被撤销，泄露并不要求错误指令提交。",
      "ROB 的核心用途包括维护精确的体系结构状态，缓存内容通常另行管理。",
      "预测准确率是统计性能指标，不能据此推出权限检查的行为。",
      "即使程序可见的计算结果正确，某些硬件状态仍可能留下可观察的时序差异。"
    ],
    "steps": [
      "先分清状态类型。寄存器的已提交值属于体系结构状态，缓存行的驻留情况属于微体系结构状态。",
      "按序提交保证错误路径不会生效，但通常不会恢复所有缓存替换与填充产生的影响。"
    ],
    "trap": "精确异常和正确回滚保证功能语义。信息是否可由时序推断，需要单独分析。"
  },
  {
    "id": "c18",
    "topic": "branch",
    "title": "隐蔽信道与侧信道",
    "source": "2025 秋 · Quiz 5A · Q4",
    "kind": "小测改编",
    "q": "讨论共享处理器资源时，以下哪一项正确区分了隐蔽信道（covert channel）和侧信道（side channel）？",
    "en": "When reasoning about shared processor resources, which statement correctly distinguishes a covert channel from a side channel?",
    "options": [
      "只有私有缓存才会产生时序侧信道。",
      "隐蔽信道的发送方有意传递信息，侧信道中的受害者通常无意泄露信息。",
      "只要存在跨核噪声，共享缓存就不可能带来时序泄露。",
      "两者的唯一区别是有没有使用分支预测。"
    ],
    "optionsEn": [
      "Only private caches can give rise to timing side channels.",
      "A covert-channel sender deliberately transmits information, whereas a side-channel victim typically leaks information unintentionally.",
      "Any cross-core noise makes timing leakage through a shared cache impossible.",
      "The only difference is whether branch prediction is involved."
    ],
    "answer": 1,
    "why": [
      "共享缓存等资源也可能因竞争而产生可观察的时延差异。",
      "这里的分类根据发送方是否有意利用非常规路径传递信息。",
      "噪声会影响可观测性，不能作为完全消除泄露的保证。",
      "多种共享硬件资源都可能成为信号载体，分支预测并非必要条件。"
    ],
    "steps": [
      "先看参与者的意图。若发送与接收双方合谋传递消息，属于隐蔽信道情形。",
      "若正常计算无意改变了可观察时延，观察者据此推断信息，则属于侧信道情形。"
    ],
    "trap": "按发送意图分类和按硬件载体分类是两个不同维度。"
  },
  {
    "id": "c19",
    "topic": "cache",
    "title": "主频翻倍后的 CPI",
    "source": "2025 秋 · Quiz 3A · Q1",
    "kind": "小测改编",
    "q": "理想 CPI 为 2.5。每条指令取指一次，20% 的指令另有一次数据访问。I-Cache 和 D-Cache 缺失率分别为 2%、6%，每次缺失额外耗费原来的 120 拍。主频翻倍，缺失的绝对时延不变，理想 CPI 不变，停顿不重叠。新 CPI 为多少？",
    "en": "Base CPI is 2.5. Each instruction requires a fetch and 20% also access data. I-cache and D-cache miss rates are 2% and 6%. Each miss costs 120 extra cycles initially. The clock frequency doubles, with fixed miss latency in seconds, unchanged base CPI and no overlap. What is the new CPI?",
    "options": [
      "6.34",
      "12.68",
      "10.18",
      "21.70"
    ],
    "optionsEn": [
      "6.34",
      "12.68",
      "10.18",
      "21.70"
    ],
    "answer": 2,
    "why": [
      "这是原来的 CPI，仍然按 120 拍计罚时。",
      "这是把整个旧 CPI 翻倍，理想 CPI 被错误地翻倍。",
      "平均每条指令 0.032 次缺失，每次 240 拍，合计 2.5 + 7.68 = 10.18。",
      "这相当于让每条指令都访问一次数据缓存。"
    ],
    "steps": [
      "以 100 条指令为基准，取指缺失 100 × 2% = 2 次，数据缺失 20 × 6% = 1.2 次。",
      "主频翻倍意味着每拍时间减半，同一段缺失时延需要 240 拍。新 CPI = 2.5 + 3.2/100 × 240。"
    ],
    "trap": "区分以秒计的延迟与以 CPU 周期计的 penalty。CPI 增加也不代表执行时间一定更长。"
  },
  {
    "id": "c20",
    "topic": "cache",
    "title": "直接映射下的乒乓效应",
    "source": "2024 秋 · Quiz 3B · Q1",
    "kind": "小测改编",
    "q": "按字节编址，空 Cache 可存 4 块，每块 4 B。依次读地址 0、1、2、16、17、18、3、19。采用普通低位组索引，直接映射和同容量 2 路组相联分别缺失多少次？",
    "en": "An empty, byte-addressed cache holds four 4-byte blocks. Read addresses 0, 1, 2, 16, 17, 18, 3 and 19 in order. With conventional low-order indexing, how many misses occur in direct-mapped and same-capacity 2-way caches, respectively?",
    "options": [
      "2，2",
      "4，2",
      "4，4",
      "8，4"
    ],
    "optionsEn": [
      "2, 2",
      "4, 2",
      "4, 4",
      "8, 4"
    ],
    "answer": 1,
    "why": [
      "直接映射下块 0 和块 4 都只能占第 0 行，无法同时驻留。",
      "直接映射在地址 0、16、3、19 缺失。两路时只在 0 和 16 首次装入。",
      "两路下虽然仍映射到同组，但有两个可用位置。",
      "首次读一个新字节不必然缺失，相邻字节可能已随整块读入。"
    ],
    "steps": [
      "先将每个地址除以 4 向下取整，块号依次为 0、0、0、4、4、4、0、4。",
      "直接映射取块号模 4，两个块交替替换。两路组相联取块号模 2，两个块可在同一组共存。"
    ],
    "trap": "强制缺失按块的首次访问判断。直接映射下最后两次缺失都属于冲突缺失。"
  },
  {
    "id": "c21",
    "topic": "cache",
    "title": "最优替换与历史统计",
    "source": "2024 秋 · Quiz 3A · Q3",
    "kind": "小测改编",
    "q": "同一组已满。候选块 X、Y、Z、W 的下一次使用分别在第 3、8、12 次后续访问和无穷远（不再访问）。即使 W 曾经访问最频繁，离线最优替换算法 OPT 应淘汰哪块？",
    "en": "A full set contains X, Y, Z and W. Their next uses are at future access numbers 3, 8, 12 and never, respectively. W was the most frequently used block in the past. Which block should offline OPT evict?",
    "options": [
      "X",
      "Y",
      "Z",
      "W"
    ],
    "optionsEn": [
      "X",
      "Y",
      "Z",
      "W"
    ],
    "answer": 3,
    "why": [
      "X 最快会被再次使用，淘汰它马上就会增加一次缺失。",
      "Y 会早于 Z 和 W 再次被用到。",
      "Z 是下一次使用最晚的有限项，但还有一个永不再访问的候选项。",
      "W 的下一次使用距离视为无穷大，淘汰它无需为未来重装付出代价。"
    ],
    "steps": [
      "对每个候选块找下一次使用距离，得到 3、8、12、∞。",
      "OPT 选择最大距离。它需预知未来，通常用作评价实际替换策略的基准。"
    ],
    "trap": "LFU 看过去的访问频率，LRU 看上一次访问时间，OPT 看下一次访问时间。"
  },
  {
    "id": "c22",
    "topic": "cache",
    "title": "Cache 优化与 AMAT",
    "source": "2024 秋 · Quiz 3B · Q3",
    "kind": "小测改编",
    "q": "在可并行索引和地址翻译的 VIPT Cache 中，组索引完全落在页内偏移。下列“技术与主要优化目标”的对应哪项正确？",
    "en": "In a VIPT cache whose set index fits entirely in the page offset, cache indexing and translation can overlap. Which pairing of a technique and its main performance target is correct?",
    "options": [
      "VIPT 并行查组与查 TLB，缩短命中路径。",
      "Critical Word First 减少程序访问的不同缓存块数量。",
      "Early Restart 通过改变块映射规则来降低冲突缺失率。",
      "采用 L2 可直接消除所有 L1 强制缺失。"
    ],
    "optionsEn": [
      "VIPT overlaps cache set lookup with the TLB lookup to shorten the hit path.",
      "Critical Word First reduces the number of distinct cache blocks a program accesses.",
      "Early Restart reduces conflict misses by changing the block mapping policy.",
      "Adding an L2 cache eliminates all compulsory misses in L1."
    ],
    "answer": 0,
    "why": [
      "虚拟地址的页内偏移可直接选组，等 TLB 返回物理页号后再核对物理标签。",
      "关键字优先改变缺失后的传输次序，减少等待关键数据的时间。",
      "提前重启允许所需数据到达后就继续执行，不改变块所在的组。",
      "L2 命中可以缩短 L1 缺失的服务时间，但不会使尚未装入 L1 的块首次访问就命中。"
    ],
    "steps": [
      "把 AMAT 拆为命中时间 + 缺失率 × 缺失代价，再判断优化发生在查找前、查找中还是缺失后。",
      "VIPT 把原本可串行的翻译与数组访问重叠。关键字优先和提前重启发生在缺失之后。"
    ],
    "trap": "虚拟索引、物理标签仍需要翻译来确认命中。不要等到 Cache 缺失后才考虑 TLB。"
  },
  {
    "id": "c23",
    "topic": "cache",
    "title": "由 Tag 反推容量",
    "source": "2025 秋 · Quiz 3B · Q2(2)",
    "kind": "小测改编",
    "q": "地址为 32 位，按字节编址。4 路组相联 Cache 每块 1 KiB，Tag 占 18 位。组索引位数和数据区容量分别是多少？",
    "en": "A 4-way set-associative cache has 32-bit byte addresses, 1 KiB blocks and 18 tag bits. How many set-index bits are needed, and what is the data capacity?",
    "options": [
      "4 位，16 KiB",
      "4 位，64 KiB",
      "6 位，64 KiB",
      "6 位，256 KiB"
    ],
    "optionsEn": [
      "4 bits, 16 KiB",
      "4 bits, 64 KiB",
      "6 bits, 64 KiB",
      "6 bits, 256 KiB"
    ],
    "answer": 1,
    "why": [
      "16 KiB 只计算了一路的数据。",
      "4 位索引表示 16 组，每组 4 块，每块 1 KiB。",
      "6 是 64 个数据块总数的以 2 为底的对数，地址里只需要标识组。",
      "6 位索引、18 位标记与 10 位块偏移合计 34 位，超过地址长度。"
    ],
    "steps": [
      "块内偏移 = log₂(1024) = 10 位。组索引 = 32 − 18 − 10 = 4 位。",
      "总数据量 = 2⁴ 组 × 4 路 × 1 KiB = 64 KiB，不计标记、有效位和脏位。"
    ],
    "trap": "地址中没有额外的“路号”字段。选组后，由标签比较确定命中哪一路。"
  },
  {
    "id": "c24",
    "topic": "dram",
    "title": "DRAM 的行切换",
    "source": "2025 秋 · Quiz 3A · Q3",
    "kind": "小测改编",
    "q": "某 DRAM Bank 已有一行保持打开，下一次读请求命中同一 Bank 的另一行。假定时序约束均满足，哪项正确描述了 PRE（预充电）的作用？",
    "en": "A DRAM bank has an open row. The next read targets a different row in that bank. Assuming timing constraints are met, what does PRE (precharge) do?",
    "options": [
      "直接选出新行中的目标列并返回数据。",
      "在同一个行缓冲区保留当前行并额外打开新行。",
      "关闭当前行并使位线重新均衡，为下一次激活做准备。",
      "承担每次破坏性读取后全部的单元数据恢复工作。"
    ],
    "optionsEn": [
      "It selects the target column in the new row and returns the data directly.",
      "It opens the new row while keeping the current row in the same row buffer.",
      "It closes the current row and equalizes the bitlines in preparation for the next activation.",
      "It performs all the work of restoring cell contents after each destructive read."
    ],
    "answer": 2,
    "why": [
      "选择列并返回数据是 READ 命令的工作。",
      "同一行缓冲区发生行冲突，须先关闭旧行才能激活另一行。",
      "PRE 使位线回到适于下一次感测的状态，之后才能 ACT 新行。",
      "激活期间，感应放大器在放大电压差的同时恢复单元电荷，PRE 用来结束这次行访问。"
    ],
    "steps": [
      "先判断行缓冲区状态。旧行未关闭且目标行不同，属于 row conflict。",
      "所需命令依次为 PRE → ACT → READ。若起初没有打开的行，可省去开头的 PRE。"
    ],
    "trap": "行缓冲区未命中可以是空行，也可以是行冲突。两者对首个 PRE 的需求不同。"
  },
  {
    "id": "c25",
    "topic": "dram",
    "title": "内存条的 Rank 与位宽",
    "source": "2024 秋 · Quiz 5B · Q4",
    "kind": "小测改编",
    "q": "一条内存标为 1Rx4 DDR4，数据通道每次传输宽度为 64 bit。忽略 ECC，问共有几个 Rank，每个 Rank 需要多少颗数据芯片？",
    "en": "A 1Rx4 DDR4 module serves a 64-bit data channel per transfer. Ignoring ECC, how many ranks are present and how many data chips are required per rank?",
    "options": [
      "1 个，8 颗",
      "4 个，16 颗",
      "1 个，16 颗",
      "2 个，8 颗"
    ],
    "optionsEn": [
      "1 rank, 8 chips per rank",
      "4 ranks, 16 chips per rank",
      "1 rank, 16 chips per rank",
      "2 ranks, 8 chips per rank"
    ],
    "answer": 2,
    "why": [
      "8 颗 x4 芯片每次传输只提供 32 bit，达不到要求的通道宽度。",
      "x4 表示单颗芯片的数据宽度，Rank 数由 1R 给出。",
      "1R 表示单 Rank，16 颗 × 每颗 4 bit = 64 bit。",
      "上下沿各有一次传输，不表示有两个 Rank。"
    ],
    "steps": [
      "把标记拆开读。1R 指一个 Rank，x4 指每颗数据芯片的接口位宽。",
      "每个传输沿都要凑齐 64 bit，所以所需芯片数 = 64/4 = 16。双沿传输影响带宽，位宽保持不变。"
    ],
    "trap": "区分每周期传输的数据量与通道宽度。这里明确以每次传输的 64 bit 为准。"
  },
  {
    "id": "c26",
    "topic": "dram",
    "title": "存储单元与 DDR",
    "source": "2024 秋 · Quiz 3B · Q4",
    "kind": "小测改编",
    "q": "对常见 SRAM、DRAM 和 DDR SDRAM，下列哪项描述有误？",
    "en": "Which statement is incorrect for conventional SRAM, DRAM and DDR SDRAM?",
    "options": [
      "DDR 依靠异步 DRAM 的无时钟接口实现双沿传输。",
      "典型 SRAM 单元可用 6 个晶体管，DRAM 单元常用 1 个晶体管和 1 个电容。",
      "即使长时间没有读写，DRAM 也可能因漏电而丢失数据。",
      "DRAM 读出时会扰动单元电荷，感应放大器会参与恢复。"
    ],
    "optionsEn": [
      "DDR uses the clockless interface of asynchronous DRAM to transfer data on both edges.",
      "A typical SRAM cell uses six transistors, while a conventional DRAM cell uses one transistor and one capacitor.",
      "DRAM can lose data through charge leakage even when there are no reads or writes for an extended period.",
      "Reading DRAM disturbs the charge in a cell, and the sense amplifier helps restore it."
    ],
    "answer": 0,
    "why": [
      "DDR SDRAM 采用同步接口，数据在数据选通信号的两个边沿传输。",
      "典型的 6T 和 1T1C 结构分别体现了锁存与电荷存储的差异。",
      "漏电持续存在，这是 DRAM 需要周期刷新的原因。",
      "激活时发生电荷共享，感测并放大后还要恢复原始数据。"
    ],
    "steps": [
      "先区分存储单元和外部接口。刷新与读后恢复是电容存储机制的问题。",
      "DDR 是同步接口的传输方式。相同总线宽度和时钟频率下，两次数据传输提高峰值带宽。"
    ],
    "trap": "双倍数据速率针对传输带宽，不能直接推导一次随机访问的延迟减半。"
  },
  {
    "id": "c27",
    "topic": "multi",
    "title": "共享行的本地写入",
    "source": "2025 秋 · Quiz 4A · Q5 · 参照 2024 秋 Quiz 4A Q3",
    "kind": "小测改编",
    "q": "按本题 MESI 约定，写入非 E/M 行时统一用 BusRdX 获取独占权。P1、P2 起初都持有同一行的 S 副本，P1 现在写这行。总线请求及写入完成后的 (P1, P2) 状态是什么？",
    "en": "In this MESI variant, writes to lines outside E/M use BusRdX to acquire exclusivity. P1 and P2 initially hold the same line in S. P1 writes the line. What request is sent and what are the resulting (P1, P2) states?",
    "options": [
      "BusRd，(S, S)",
      "无请求，(M, I)",
      "BusRdX，(E, I)",
      "BusRdX，(M, I)"
    ],
    "optionsEn": [
      "BusRd, (S, S)",
      "No request, (M, I)",
      "BusRdX, (E, I)",
      "BusRdX, (M, I)"
    ],
    "answer": 3,
    "why": [
      "BusRd 获取读权限，不能保证其他副本失效。",
      "P1 无法在没有一致性通知的情况下让 P2 的 S 副本失效。",
      "E 表示独占且干净，实际写入后该行进入 M。",
      "BusRdX 取得独占写权限，P2 失效，P1 修改本地数据后为 M。"
    ],
    "steps": [
      "S 表示可以本地读，但可能还有其他副本。写入前必须使其他共享者失效。",
      "P2 监听到独占请求后 S→I。P1 获得权限并写入后 S→M，回写式缓存允许主存暂时保留旧值。"
    ],
    "trap": "有的协议将 S→M 单独记为 BusUpgr。本题沿用本科小测给出的简化 BusRdX 记法。"
  },
  {
    "id": "c28",
    "topic": "multi",
    "title": "读请求遇到其他核的脏行",
    "source": "2024 秋 · Quiz 4B · Q5",
    "kind": "小测改编",
    "q": "按总线式 MESI，Flush 把最新数据同时交给请求者和主存。P1 没有某行，P2 以 M 状态持有该行。P1 只读此行，完成后发生什么？",
    "en": "In a bus-based MESI model, Flush supplies the latest data to both the requester and memory. P1 has no copy of a line held in M by P2. What happens when P1 reads the line?",
    "options": [
      "P1 发 BusRdX，最终为 (M, I)。",
      "P1 发 BusRd，P2 执行 Flush，最终为 (S, S)。",
      "P1 直接从主存读，最终为 (E, M)。",
      "P1 发 BusRd，最终为 (S, M)。"
    ],
    "optionsEn": [
      "P1 issues BusRdX. The final states are (M, I).",
      "P1 issues BusRd and P2 responds with Flush. The final states are (S, S).",
      "P1 reads directly from main memory. The final states are (E, M).",
      "P1 issues BusRd. The final states are (S, M)."
    ],
    "answer": 1,
    "why": [
      "P1 只要读取数据，没有要求独占写权限。",
      "P2 提供最新数据并降级，主存也得到更新，两份缓存行均为干净的共享副本。",
      "主存的值可能已经过期，且 E 和 M 都要求独占，不能同时存在。",
      "MESI 的 M 表示修改且独占。若另有共享者，P2 不能继续保持 M。"
    ],
    "steps": [
      "P1 读缺失，发出 BusRd。P2 的 M 表明它是最新数据的持有者。",
      "按照题设 Flush 语义，P2 把数据放上总线，P1 和主存接收。P1 从 I 到 S，P2 从 M 到 S。"
    ],
    "trap": "MOESI 的 O 可以保留共享脏副本。不要把这个额外状态套进四态 MESI。"
  },
  {
    "id": "c29",
    "topic": "multi",
    "title": "顺序一致性下的最终值",
    "source": "2024 秋 · Quiz 4C · Q4",
    "kind": "小测改编",
    "q": "共享变量 x、y、z 初值均为 0。P1 依次执行 A（x=1）、B（y=z），P2 依次执行 C（y=2）、D（z=x）。沿用题设，将每条赋值视为一步原子操作。在 SC 下哪组最终值 (x, y, z) 不可能出现？",
    "en": "Shared x, y and z start at zero. P1 executes A (x=1) then B (y=z). P2 executes C (y=2) then D (z=x). Treat each assignment as one atomic step. Which final (x, y, z) is impossible under sequential consistency?",
    "options": [
      "(1, 2, 1)",
      "(1, 0, 0)",
      "(1, 1, 1)",
      "(1, 2, 0)"
    ],
    "optionsEn": [
      "(1, 2, 1)",
      "(1, 0, 0)",
      "(1, 1, 1)",
      "(1, 2, 0)"
    ],
    "answer": 3,
    "why": [
      "可按 A→B→C→D 执行。C 覆盖了 B 对 y 的写入。",
      "可按 C→D→A→B 执行。D 读到旧 x，B 读到零。",
      "可按 C→A→D→B 执行。D 读到 1，B 再把 1 写给 y。",
      "z 为 0 迫使 D 早于 A，此时 C→D→A→B，最后 y 只能为 0。"
    ],
    "steps": [
      "先列程序序 A→B 与 C→D。由于只有 A 把 x 改为 1，若想得到 z=0，D 必须在 A 之前。",
      "将约束串成 C→D→A→B。最后的 B 把 z=0 写入 y，与 y=2 矛盾。"
    ],
    "trap": "SC 允许穿插执行，但两个处理器各自的程序顺序都要保留。判断不可能时，找一条被读值强制确定的先后关系。"
  },
  {
    "id": "c30",
    "topic": "multi",
    "title": "TSO 下的本核转发",
    "source": "2025 秋 · Quiz 4B · Q2",
    "kind": "小测改编",
    "q": "初始 x=y=0。P1 执行 x=1 → r1=x → r3=y，P2 执行 y=2 → r2=y → r4=x。每个核有 FIFO 写缓冲，可向本核同址读转发，无屏障。按 (r1,r2,r3,r4) 排列，哪组结果在 TSO 下可能、在 SC 下不可能？",
    "en": "Initially x=y=0. P1 runs x=1 → r1=x → r3=y. P2 runs y=2 → r2=y → r4=x. Each core has a FIFO store buffer with local forwarding and there are no fences. Which (r1,r2,r3,r4) is allowed by TSO but forbidden by SC?",
    "options": [
      "(1, 0, 0, 0)",
      "(1, 2, 2, 1)",
      "(1, 2, 0, 0)",
      "(1, 2, 2, 0)"
    ],
    "optionsEn": [
      "(1, 0, 0, 0)",
      "(1, 2, 2, 1)",
      "(1, 2, 0, 0)",
      "(1, 2, 2, 0)"
    ],
    "answer": 2,
    "why": [
      "P2 读自己的 y 一定能得到 2。即使写还未排出，也可从本核写缓冲转发。",
      "SC 可先安排两个写，再执行两个核剩余的读。",
      "两核的写都暂缓对外可见，本核读拿到新值，交叉读仍看到零。SC 下这样会形成顺序环。",
      "SC 下先执行完整的 P2，再执行 P1 即可得到这组结果。"
    ],
    "steps": [
      "锁定同址读 r1=1、r2=2。TSO 可令两次写都先停留在各自缓冲中，交叉读在写排出前进行。",
      "若 SC 也能双零，则必须有 写x → P1读y → 写y → P2读x → 写x，构成环，无法排出全局顺序。"
    ],
    "trap": "TSO 允许不同地址的后续读绕过前写，仍要求本核读到同一地址最新的本地写。"
  },
  {
    "id": "c31",
    "topic": "ext",
    "title": "NVMe 提交与完成队列",
    "source": "2025 秋 · Quiz 5A · Q1",
    "kind": "小测改编",
    "q": "普通 NVMe 主存队列模型中，主机向 SSD 发出读请求。以下哪一项正确描述了命令与完成项的流向？",
    "en": "For an NVMe read using normal host-memory queues, which statement correctly describes command submission and completion?",
    "options": [
      "主机把命令写入 SQ 并通知设备，设备处理后把完成项写入 CQ。",
      "主机将请求写入 CQ，设备读出后把处理结果写入 SQ。",
      "主机先写 SQ，设备传完数据后由主机自行生成 CQ 完成项。",
      "设备在主机写入命令前，先替主机更新 SQ 尾指针门铃。"
    ],
    "optionsEn": [
      "The host writes a command to the SQ and notifies the device. The device processes it and writes a completion entry to the CQ.",
      "The host writes a request to the CQ. The device reads it and writes the result to the SQ.",
      "The host writes to the SQ and then creates its own CQ entry once the device finishes transferring data.",
      "The device updates the SQ tail doorbell on behalf of the host before the host writes the command."
    ],
    "answer": 0,
    "why": [
      "主机是提交队列的生产者，设备是完成队列的生产者。",
      "SQ 和 CQ 的职责对调了。SQ 存请求，CQ 存完成信息。",
      "完成状态由设备报告，主机负责消费完成项。",
      "SQ 尾指针门铃由主机更新，以通知设备新命令已经可取。"
    ],
    "steps": [
      "主机写入 Submission Queue 条目，再通过 MMIO 更新 SQ tail doorbell。设备据此取走请求。",
      "设备完成数据传输后将完成项写入 Completion Queue。主机处理完成项并更新 CQ head doorbell。"
    ],
    "trap": "队列位于主机内存，不代表所有队列项都由 CPU 写入。分清内存归属与生产者。"
  },
  {
    "id": "c32",
    "topic": "ext",
    "title": "RAID 5 单块随机更新",
    "source": "2024 秋 · Quiz 5B · Q3",
    "kind": "小测改编",
    "q": "健康的 RAID 5 阵列中，主机只改写某条带的一个数据块。使用 read-modify-write，旧数据和旧校验都未缓存，不合并写入。共需多少次底层块读写？",
    "en": "A healthy RAID 5 array updates one data block in a stripe using read-modify-write. Neither old data nor old parity is cached, and writes are not combined. How many physical block reads and writes are required?",
    "options": [
      "1 读 1 写",
      "2 读 2 写",
      "2 读 1 写",
      "0 读 2 写"
    ],
    "optionsEn": [
      "1 read, 1 write",
      "2 reads, 2 writes",
      "2 reads, 1 write",
      "0 reads, 2 writes"
    ],
    "answer": 1,
    "why": [
      "还必须处理校验块，以便阵列保留恢复能力。",
      "读旧数据和旧校验，计算后写新数据及新校验，各两次。",
      "写入数据后还要把更新后的校验持久化。",
      "无旧值的部分条带更新无法按题设的 read-modify-write 直接求出新校验。"
    ],
    "steps": [
      "新校验 = 旧校验 ⊕ 旧数据 ⊕ 新数据。主机只提供新数据，因此另需读取两个旧块。",
      "再把新数据和新校验分别写回。一个逻辑小写产生 4 次物理块 I/O。"
    ],
    "trap": "整条带写可以直接由所有新数据计算校验，不能套用本题的小写开销。"
  },
  {
    "id": "c33",
    "topic": "ext",
    "title": "页级映射表与启动扫描",
    "source": "2024 秋 · Quiz 5A · Q1",
    "kind": "小测改编",
    "q": "256 GiB 的 SSD 使用页级 FTL，页大小 4 KiB，每条映射占 4 B。启动时读遍所有页的元数据，每页耗时 10 μs，两条通道可完全并行。忽略额外预留空间和其他开销，表大小与扫描时间约为多少？",
    "en": "A 256 GiB SSD uses page-level mapping, 4 KiB pages and 4-byte entries. Rebuilding the table requires reading each page’s metadata at 10 μs per page. Two channels operate fully in parallel. Ignore spare capacity and other overhead. What are the table size and scan time?",
    "options": [
      "256 MiB，336 s",
      "128 MiB，336 s",
      "256 MiB，671 s",
      "128 MiB，671 s"
    ],
    "optionsEn": [
      "256 MiB, 336 s",
      "128 MiB, 336 s",
      "256 MiB, 671 s",
      "128 MiB, 671 s"
    ],
    "answer": 0,
    "why": [
      "总页数为 2²⁶，映射表有 2²⁸ 字节。双通道将理想扫描时间减半至约 336 秒。",
      "通道并行只能缩短扫描时间，映射条目数仍然等于总页数。",
      "671 秒是一条通道串行读取所有页面所需的时间。",
      "表大小误除以 2，而扫描时间又遗漏通道并行。"
    ],
    "steps": [
      "先求页数 2³⁸ B / 2¹² B = 2²⁶。映射表大小为 2²⁶ × 4 B = 256 MiB。",
      "扫描耗时为 2²⁶ × 10 μs / 2 ≈ 335.54 s，约 5.59 分钟。原题选项以分钟粗略分档。"
    ],
    "trap": "重建需扫描每一页的元数据。不能用映射表自身所占的页数来估算扫描次数。"
  },
  {
    "id": "c34",
    "topic": "ext",
    "title": "GPU 的 Warp 调度",
    "source": "2025 秋 · Quiz 3B · Q5",
    "kind": "小测改编",
    "q": "某 SM 上 Warp A 因等待访存结果而停顿，调度器转去发射已就绪的 Warp B。仅根据这个现象，可以得出什么结论？",
    "en": "On an SM, warp A stalls on memory and the scheduler issues an instruction from ready warp B. What can be concluded from this observation alone?",
    "options": [
      "Warp A 内部的年轻指令越过了正在等待的老指令。",
      "等待期间 Warp A 所有寄存器都必须先写回主存。",
      "Warp B 的执行缩短了 Warp A 这次访存本身的物理延迟。",
      "调度器利用不同 Warp 间的线程级并行隐藏访存延迟。"
    ],
    "optionsEn": [
      "A younger instruction in warp A has bypassed the stalled older instruction.",
      "All registers belonging to warp A must first be saved to main memory during the stall.",
      "Executing warp B reduces the latency of warp A’s memory access itself.",
      "The scheduler uses thread-level parallelism across warps to hide memory latency."
    ],
    "answer": 3,
    "why": [
      "观察到的是调度了 B，没有证据显示 A 内部发生指令重排。",
      "多个驻留 Warp 的上下文已在 SM 中保留，切换发射对象不要求把寄存器写回主存。",
      "其他工作可以填补等待期间的空闲发射槽，访存本身仍可能耗时相同。",
      "有其他就绪 Warp 时，SM 可以继续工作，提高执行资源利用率。"
    ],
    "steps": [
      "确定被切换的单位。这里是两个 Warp，属于不同的一组线程。",
      "再区分延迟和吞吐量。重叠独立工作的直接收益是减少执行单元空闲时间。"
    ],
    "trap": "从跨 Warp 的调度，不能推出单线程内部支持乱序发射。"
  }
];
