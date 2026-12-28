window.PRACTICE = [
  {
    id: "s01", topic: "branch", title: "两位饱和计数器的预测时刻",
    source: "易错点专项", kind: "自编练习",
    q: "2-bit 饱和计数器当前为 01，实际分支结果为 T。本次预测和更新后的状态分别是什么？",
    en: "A standard 2-bit saturating counter is in state 01. The branch is actually taken. What was the prediction and what is the updated state?",
    options: ["预测 T，更新为 10", "预测 N，更新为 10", "预测 N，更新为 00", "预测 T，更新为 11"],
    optionsEn: ["Predict T, update to 10", "Predict N, update to 10", "Predict N, update to 00", "Predict T, update to 11"],
    answer: 1,
    why: ["10 是更新后的状态，用它预测本次分支会提前用到实际结果。", "旧值 01 的高位为 0，先预测 N。实际为 T，计数加一到 10。", "实际为 N 才会从 01 减到 00。", "旧值 01 应预测 N，单次更新也不能越过 10 直接到 11。"],
    steps: ["预测阶段读取旧值。00、01 预测 N，10、11 预测 T。", "分支结果确定后，按实际方向更新。T 加一，N 减一，边界饱和。因此这次预测错误，下次再查该项才会预测 T。"],
    trap: "每一拍分开记录旧状态、预测值、实际值和新状态。状态更新看实际结果。"
  },
  {
    id: "s02", topic: "perf", title: "小端存储中的 sb、lb 和 lbu",
    source: "易错点专项", kind: "自编练习",
    q: "RV32 小端机在字节地址 A 处存有对齐字 0x12345678，x5 = A，x6 = 0x0000AB80。依次执行 sb x6, 1(x5)、lb x7, 1(x5)、lbu x8, 1(x5)。此后从 A 读出的整字、x7、x8 分别是什么？",
    en: "On little-endian RV32, an aligned word at A is 0x12345678. Let x5 = A and x6 = 0x0000AB80. Execute sb x6, 1(x5), lb x7, 1(x5), then lbu x8, 1(x5). What are the new word at A, x7 and x8?",
    options: ["0x12805678，0xFFFFFF80，0x00000080", "0x1234AB78，0xFFFFFFAB，0x000000AB", "0x12348078，0x00000080，0xFFFFFF80", "0x12348078，0xFFFFFF80，0x00000080"],
    optionsEn: ["0x12805678, 0xFFFFFF80, 0x00000080", "0x1234AB78, 0xFFFFFFAB, 0x000000AB", "0x12348078, 0x00000080, 0xFFFFFF80", "0x12348078, 0xFFFFFF80, 0x00000080"],
    answer: 3,
    why: ["把 A + 1 当成从高端数起的第二个字节。", "sb 固定取源寄存器的最低 8 位，地址偏移不会改变源字节。", "整字正确，但颠倒了符号扩展与零扩展。", "A + 1 被改为 80，lb 复制符号位 1，lbu 补零。"],
    steps: ["地址从低到高原为 78、56、34、12，执行 sb 后为 78、80、34、12。", "重新组合整字为 0x12348078。字节 0x80 作有符号数是 −128，作无符号数是 128。"],
    trap: "端序决定字节放在哪里，加载指令的种类决定取出后如何扩展。"
  },
  {
    id: "s03", topic: "perf", title: "Amdahl 公式中的时间比例",
    source: "易错点专项", kind: "自编练习",
    q: "乘法占动态指令的 20%，每条 6 拍，其余每条 1 拍，开销可相加。仅把乘法降为每条 2 拍，指令数和频率不变。原乘法耗时占比及整体加速比各为多少？",
    en: "Multiplies are 20% of dynamic instructions and take 6 cycles each. All others take 1 cycle. Costs add. Multiply latency drops to 2 cycles with frequency and instruction count unchanged. Find the old multiply time fraction and overall speedup.",
    options: ["60%，5/3 倍", "20%，15/13 倍", "60%，3 倍", "40%，15/11 倍"],
    optionsEn: ["60%, 5/3×", "20%, 15/13×", "60%, 3×", "40%, 15/11×"],
    answer: 0,
    why: ["原来 120/200 的周期用于乘法，总周期由 200 降到 120。", "把指令条数占比 20% 当成了耗时占比。", "3 倍只是乘法部分的局部加速。", "40% 是其余指令的原耗时占比。"],
    steps: ["以 100 条为例，原周期为 20 × 6 + 80 × 1 = 200，乘法占 60%。", "优化后共 20 × 2 + 80 = 120 拍。也可用 1/(0.4 + 0.6/3) = 5/3。"],
    trap: "若题目给的是动态指令比例，先乘各类 CPI，再除以总 CPI 得时间比例。"
  },
  {
    id: "s04", topic: "perf", title: "加速倍数、性能提升和节省时间",
    source: "易错点专项", kind: "自编练习",
    q: "同一工作负载的加速比为 1.75 倍。以原值为基准，性能提升百分比和执行时间下降百分比分别是多少？",
    en: "A fixed workload runs with a speedup of 1.75×. Relative to the baseline, what are the percentage increase in performance and decrease in execution time?",
    options: ["175%，75%", "75%，57.14%", "75%，42.86%", "42.86%，75%"],
    optionsEn: ["175%, 75%", "75%, 57.14%", "75%, 42.86%", "42.86%, 75%"],
    answer: 2,
    why: ["175% 是新性能与原性能之比。", "57.14% 是剩余耗时占比。", "性能增幅为 1.75 − 1，耗时降幅为 1 − 1/1.75。", "两个百分比的位置颠倒。"],
    steps: ["设原来用时 7 秒，优化后用时 7/1.75 = 4 秒。", "性能提升 (7/4 − 1) × 100% = 75%，用时下降 (7 − 4)/7 ≈ 42.86%。"],
    trap: "看到“提升了多少”和“变为原来的多少”，先确定是否要减去基准值。"
  },
  {
    id: "s05", topic: "pipe", title: "Load-use 停顿时各流水寄存器的动作",
    source: "易错点专项", kind: "自编练习",
    q: "经典五级单发射流水线有前递。当前 lw 在 EX，紧随的 add 在 ID 且下一拍的 EX 需要该加载值。数据到 MEM 结束才可用。为插入一拍气泡，当前周期末应怎样处理？",
    en: "In a classic five-stage pipeline with forwarding, lw is in EX and the next add is in ID. The add needs the load result in EX, but the data arrives only at the end of MEM. What should happen at this cycle boundary?",
    options: ["冻结全部流水寄存器一拍", "冻结 PC 与 IF/ID，向 ID/EX 写入无效操作，允许 lw 前进", "让 PC 前进，清除 IF/ID 中的 add", "冻结 EX/MEM，允许 add 进入 EX"],
    optionsEn: ["Freeze all pipeline registers for one cycle.", "Freeze the PC and IF/ID, insert a bubble into ID/EX, and let lw advance.", "Advance the PC and flush add from IF/ID.", "Freeze EX/MEM and let add enter EX."],
    answer: 1,
    why: ["全线冻结会使 lw 也无法向 MEM 推进。", "前端保留消费者，EX 下一拍为空，生产者照常读内存。", "清除 add 会丢失本应执行的指令。", "阻塞生产者并提前放行消费者，数据仍然不可用。"],
    steps: ["下一拍要让 lw 进入 MEM，同时把 add 留在 ID。", "再下一拍让 add 进入 EX，使用从 MEM/WB 前递的值。"],
    trap: "Stall 描述某一级保持原内容，bubble 描述向下游传播的空操作。一次冒险可以同时看到两者。"
  },
  {
    id: "s06", topic: "ooo", title: "Scoreboard 的队首阻塞",
    source: "易错点专项", kind: "自编练习",
    q: "经典 CDC 6600 记分牌按序发射，无重命名。I1 正在计算 R1，下一条 I2 也要写 R1，I3 与前两条完全独立。两条新指令所需功能单元均空闲。只要 I1 还没写回，哪项正确？",
    en: "A classic in-order-issue scoreboard has no renaming. I1 is producing R1. Next, I2 also writes R1, and I3 is independent. Both new instructions have free functional units. What happens while I1 remains pending?",
    options: ["I2 发射后等到写回时再检查 WAW", "I2 暂停发射，I3 可跳过它", "I2 因 RAW 等待读操作数，I3 发射", "I2 因 WAW 停在发射，I3 也无法发射"],
    optionsEn: ["I2 issues and checks for a WAW hazard only at writeback.", "I2 stalls at issue, but I3 can issue ahead of it.", "I2 waits to read its operands because of a RAW hazard, and I3 issues.", "A WAW hazard blocks I2 at issue, so I3 cannot issue either."],
    answer: 3,
    why: ["经典记分牌在发射时检查目标寄存器是否已有写者。", "顺序发射不能跳过 I2。", "两条指令都写 R1，给出的冲突是 WAW。", "目标寄存器仍被占用，顺序发射又使后续指令受阻。"],
    steps: ["先查功能单元，再查目的寄存器。即使功能单元空闲，若 R1 有未完成的写者，I2 仍不能发射。", "已发射指令可乱序执行或完成，尚未发射的 I3 必须在 I2 后进入。"],
    trap: "经典记分牌在发射挡 WAW，在读操作数等 RAW，在写回前挡 WAR。"
  },
  {
    id: "s07", topic: "ooo", title: "Tomasulo 中旧消费者等待哪个标签？",
    source: "易错点专项", kind: "自编练习",
    q: "经典 Tomasulo 无 ROB。I1 将写 F2，标签 M1。I2 读取 F2，发射时 M1 尚未就绪。随后 I3 也写 F2，标签 A2。若 A2 先广播，随后 M1 广播，I2 应使用哪个结果，最终 F2 留下哪个结果？",
    en: "With classic Tomasulo and no ROB, I1 produces F2 with tag M1. I2 issues while awaiting that source. A younger I3 writes F2 with tag A2. A2 broadcasts before M1. Which tag supplies I2 and which result remains in F2?",
    options: ["I2 用 M1，F2 留 A2", "I2 用 A2，F2 留 M1", "I2 用 A2，F2 留 A2", "I2 用 M1，F2 留 M1"],
    optionsEn: ["I2 uses M1, and F2 retains the result from A2.", "I2 uses A2, and F2 retains the result from M1.", "I2 uses A2, and F2 retains the result from A2.", "I2 uses M1, and F2 retains the result from M1."],
    answer: 0,
    why: ["I2 发射时锁定 M1。A2 是 F2 的较新写者，迟到的 M1 只唤醒仍等它的消费者。", "把消费者误接到新写者，还让旧写者覆盖新结果。", "I2 源标签不会随寄存器映射自动更新。", "M1 广播时已不再是 F2 的当前写者。"],
    steps: ["I2 先在保留站记下 M1，I3 改的是后续查询 F2 时看到的映射。", "A2 广播写入 F2，I2 标签不匹配。M1 稍后只被匹配 M1 的保留站接收。"],
    trap: "按标签匹配等待者，再单独检查寄存器状态表。最近广播的值不一定属于最新的程序版本。"
  },
  {
    id: "s08", topic: "ooo", title: "ROB 中两个异常谁先处理？",
    source: "易错点专项", kind: "自编练习",
    q: "ROB 从老到新为 I1、I2、I3。I1 尚未完成，I3 先报告除零，I2 随后报告缺页，I1 最后正常完成。无其他异常或误预测。精确异常处理器首先向软件报告什么？",
    en: "A ROB contains I1, I2 and I3 from oldest to youngest. I3 reports divide-by-zero first, I2 later reports a page fault and I1 eventually completes normally. No other faults or mispredictions occur. What is the first precise trap visible to software?",
    options: ["发现 I3 除零时立刻报告", "先提交 I2，再报告它的缺页", "提交 I1 后报告 I2 缺页，撤销 I2、I3", "提交 I1 后先报告 I3，保留 I2"],
    optionsEn: ["Report the divide-by-zero exception as soon as I3 detects it.", "Commit I2 before reporting its page fault.", "Commit I1, report the page fault from I2, and squash I2 and I3.", "Commit I1, report the exception from I3 first, and keep I2."],
    answer: 2,
    why: ["I3 前面的指令尚未确定能否提交。", "故障指令本身不能按正常路径提交。", "I1 是最后一条可正常提交的指令，I2 是程序顺序上的首个故障。", "I2 在程序顺序中更老，优先处理。"],
    steps: ["每个异常先记入自己的 ROB 项。只要 I1 还在队首，就不能把后面的异常交给软件。", "I1 提交后，I2 成为队首。保存 I2 的故障位置并清除它及其后的推测结果。"],
    trap: "检测时刻可以乱序，精确异常的交付顺序服从程序顺序。"
  },
  {
    id: "s09", topic: "ooo", title: "LSQ 遇到同址的多次写入",
    source: "易错点专项", kind: "自编练习",
    q: "依程序顺序有 S1 写 X = 10、S2 写 X = 20、L 读 X、S3 写 X = 30。各操作宽度、地址完全相同，地址已知，均未提交。S1 和 S3 的数据就绪，S2 的数据未就绪。采用非推测的存储转发，L 应如何取值？",
    en: "Program order is S1: X = 10, S2: X = 20, L: read X, S3: X = 30. All addresses are known, identical and equal in width. Nothing has committed. Only S2's data is unavailable. Under non-speculative forwarding, what should L do?",
    options: ["立即取 S1 的 10", "等待 S2，然后取 20", "立即取 S3 的 30", "读 Cache 中的旧值"],
    optionsEn: ["Immediately forward 10 from S1.", "Wait for S2, then forward 20.", "Immediately forward 30 from S3.", "Read the old value from the cache."],
    answer: 1,
    why: ["S1 已被程序顺序上更近的 S2 覆盖。", "S2 是 L 之前最近的同址写，必须等到它的数据就绪。", "S3 比 L 年轻，不能反向供数。", "已知有尚未提交的同址写，Cache 可能过时。"],
    steps: ["从 L 沿程序顺序向前找同址写，排除比 L 年轻的 S3。", "第一个匹配是 S2，匹配后不能因数据未到而退回 S1。"],
    trap: "先按年龄和地址选出正确来源，再检查该来源的数据就绪位。"
  },
  {
    id: "s10", topic: "branch", title: "Gshare 中的索引与表项内容",
    source: "易错点专项", kind: "自编练习",
    q: "Gshare 的 PHT 有 16 个两位计数器。PC 去除对齐位后取低四位 1010，GHR = 0110，按位异或索引。PHT[12] = 01，PHT[10] = 11，PHT[6] = 10，编号用十进制。预测时读哪个表项，方向是什么？",
    en: "A gshare PHT has sixteen two-bit counters. The four aligned PC bits are 1010 and the GHR is 0110. XOR gives the index. PHT[12] = 01, PHT[10] = 11 and PHT[6] = 10, with decimal indices. Which entry is read and what does it predict?",
    options: ["PHT[10]，T", "PHT[6]，T", "PHT[12]，T", "PHT[12]，N"],
    optionsEn: ["PHT[10], T", "PHT[6], T", "PHT[12], T", "PHT[12], N"],
    answer: 3,
    why: ["只用了 PC，遗漏全局历史。", "只用了 GHR，遗漏 PC。", "索引的高位不能直接表示分支方向。", "1010 XOR 0110 = 1100，即 12。表中 01 预测 N。"],
    steps: ["先求 4 位地址 1100，按十进制查第 12 号表项。", "再读取该项的 2 位内容 01，按计数器高位 0 预测不跳转。"],
    trap: "GHR、PHT 的索引和 PHT 存的计数器是三个不同对象。题目只给索引而没给表项时，通常无法断定方向。"
  },
  {
    id: "s11", topic: "cache", title: "全相联 Cache 应留多少位 Tag？",
    source: "易错点专项", kind: "自编练习",
    q: "32 位物理地址按字节编址。全相联 Cache 数据容量 16 KiB，块长 64 B。每个地址中的 Tag、Index、Offset 各占多少位？",
    en: "Physical addresses are 32 bits and byte-addressed. A fully associative cache has 16 KiB of data in 64-byte blocks. How many bits are used for tag, index and offset?",
    options: ["26、0、6", "18、8、6", "24、2、6", "32、0、0"],
    optionsEn: ["26, 0, 6", "18, 8, 6", "24, 2, 6", "32, 0, 0"],
    answer: 0,
    why: ["全相联只有一组，块长为 2⁶ B，标记取余下 26 位。", "这是同容量直接映射的字段划分。", "2 位组索引会把 Cache 分成 4 组。", "全相联仍要根据块内偏移选择具体字节。"],
    steps: ["总行数为 16 KiB/64 B = 256，全相联的 256 行都在同一组，Index = log₂ 1 = 0。", "Offset = 6，Tag = 32 − 0 − 6 = 26。"],
    trap: "并行比较 256 个 Tag 不需要 8 位地址索引。硬件内部的行编号和主存地址中的 Index 不同。"
  },
  {
    id: "s12", topic: "cache", title: "用全相联 LRU 对照区分 3C",
    source: "易错点专项", kind: "自编练习",
    q: "空的两行直接映射 Cache 按块号 mod 2 选行，依次读块 0、2、0、1、2。按同容量全相联 LRU 作为对照，第 3 次和第 5 次访问的缺失分别属于哪类？",
    en: "An empty two-line direct-mapped cache selects a line by block number mod 2. Access blocks 0, 2, 0, 1, 2. Using a same-size fully associative LRU reference, classify the misses at accesses 3 and 5.",
    options: ["冷缺失、冲突缺失", "冲突缺失、冲突缺失", "冲突缺失、容量缺失", "容量缺失、容量缺失"],
    optionsEn: ["Compulsory miss, conflict miss", "Conflict miss, conflict miss", "Conflict miss, capacity miss", "Capacity miss, capacity miss"],
    answer: 2,
    why: ["第 3 次重访块 0，已经不是首次访问。", "最后的块 2 在全相联 LRU 对照中也被淘汰了。", "第 3 次对照命中，第 5 次对照缺失，且两次都不是首次访问。", "第 3 次对照可以同时容纳 0、2。"],
    steps: ["直接映射中 0、2 都去第 0 行，五次访问全部缺失。", "全相联 LRU 按新到旧的顺序是 [0] → [2,0] → [0,2] → [1,0] → [2,1]。第 3 次命中刷新了 0 的次序，随后 1 逐出 2。"],
    trap: "同一组中发生替换，并不足以判定冲突缺失。先排除首次访问，再查同容量全相联 LRU 的这一拍。"
  },
  {
    id: "s13", topic: "cache", title: "AMAT 中缺失代价是额外还是总耗时？",
    source: "易错点专项", kind: "自编练习",
    q: "一次访问命中时总共用 2 ns，缺失时从开始查询到返回数据总共用 42 ns，缺失率为 10%。平均访存时间为多少？",
    en: "A hit takes 2 ns in total. A miss takes 42 ns from the start of the lookup to the return of the data. The miss rate is 10%. What is the average memory access time?",
    options: ["4.2 ns", "6.0 ns", "6.2 ns", "40 ns"],
    optionsEn: ["4.2 ns", "6.0 ns", "6.2 ns", "40 ns"],
    answer: 1,
    why: ["只计入了缺失路径。", "按互斥的两条完整路径加权，0.9 × 2 + 0.1 × 42 = 6。", "42 ns 已含查询时间，额外加一次会重复计费。", "40 ns 是每次缺失相对命中的额外代价。"],
    steps: ["把缺失总耗时换成增量，Penalty = 42 − 2 = 40 ns。", "所有访问都要查一次缓存，AMAT = 2 + 0.1 × 40 = 6 ns。"],
    trap: "英文里的 total miss time 与 additional miss penalty 含义不同。可以用缺失率取 100% 时应返回 42 ns 来自检。"
  },
  {
    id: "s14", topic: "multi", title: "MESI 中已修改副本上的本地读",
    source: "易错点专项", kind: "自编练习",
    q: "在写回式 MESI 系统中，P1 持有 X 的 M 副本，值为 60。P2 为 I，主存仍为 20。只有 P1 再次读 X，无其他操作。读值、P1 新状态、主存值及总线事务是什么？",
    en: "In write-back MESI, P1 holds X in M with value 60, P2 is I and memory contains 20. Only P1 reads X again. Give the value read, P1 state, memory value and bus action.",
    options: ["60，S，60，Flush", "20，S，20，BusRd", "60，E，60，无", "60，M，20，无"],
    optionsEn: ["60, S, 60, Flush", "20, S, 20, BusRd", "60, E, 60, no bus transaction", "60, M, 20, no bus transaction"],
    answer: 3,
    why: ["另一核心发起读缺失时才可能出现这种降级。", "本地已有最新数据，无须读取过期的主存。", "本地读没有把脏数据写回，不能变成干净的 E。", "M 状态可本地读写，本次是静默命中。"],
    steps: ["先区分 PrRd 与嗅探到的 BusRd。本次请求来自持有 M 的核心自身。", "本地读命中，直接返回 60，不触发写回或失效。"],
    trap: "状态转移前先写出发起者。同样是“读”，本核读和其他核读对 M 的影响不同。"
  },
  {
    id: "s15", topic: "ext", title: "RAID 5 混合负载的物理 I/O 预算",
    source: "易错点专项", kind: "自编练习",
    q: "5 块盘组成健康 RAID 5，每盘每秒可做 12 000 次随机单块读或写。主机请求中 2/3 是单块读，1/3 是走读改写的单块写。负载均匀，无缓存、合并或其他瓶颈，理论主机 IOPS 上限是多少？",
    en: "Five healthy RAID 5 drives each sustain 12,000 random single-block IOPS. Two thirds of host requests are reads and one third are small read-modify-writes. Assume balanced load, no caching or coalescing and no other bottleneck. What is the ideal host IOPS limit?",
    options: ["30 000", "15 000", "24 000", "60 000"],
    optionsEn: ["30,000", "15,000", "24,000", "60,000"],
    answer: 0,
    why: ["每三个主机请求平均消耗六次物理 I/O，60 000/2 = 30 000。", "这是纯随机小写上限。", "按四块盘算预算会漏掉分布式校验所在盘处理的其他条带请求。", "这是总物理 IOPS，未扣除小写代价。"],
    steps: ["一次读用一次物理 I/O，一次小写需读旧数据与旧校验，再写新数据与新校验，共四次。", "每个主机请求平均消耗 2/3 × 1 + 1/3 × 4 = 2 次物理 I/O。"],
    trap: "应按请求占比加权每次请求消耗的工作量，不能把纯读和纯写的吞吐量按占比直接平均。"
  },
  {
    id: "s16", topic: "dram", title: "行冲突还要等多久才能关行？",
    source: "易错点专项", kind: "自编练习",
    q: "同一 DRAM Bank 的旧行已激活 20 ns，此时请求另一行。tRAS = 32 ns、tRP = 12 ns、tRCD = 14 ns、CL 对应 10 ns。无其他约束。从请求到达到首数据最少多久？",
    en: "A DRAM bank's current row was activated 20 ns ago. A different row is requested now. Let tRAS = 32 ns, tRP = 12 ns, tRCD = 14 ns and CAS latency = 10 ns. With no other constraints, how long from arrival to first data?",
    options: ["24 ns", "36 ns", "48 ns", "68 ns"],
    optionsEn: ["24 ns", "36 ns", "48 ns", "68 ns"],
    answer: 2,
    why: ["只算了激活新行和读列，遗漏关旧行。", "假定旧行现在就能关，忽略 tRAS 的剩余时间。", "还需等待 12 ns，再花 12 + 14 + 10 ns。", "把完整 tRAS 加上去了，旧行已激活 20 ns。"],
    steps: ["最早 PRE 时刻相对现在为 max(0, 32 − 20) = 12 ns。", "PRE 后等 12 ns 发 ACT，在 38 ns 发 READ，第 48 ns 得到首个数据。"],
    trap: "时间轴原点是请求到达时刻。只有尚未满足的激活时间约束才会延长本次等待。"
  },
  {
    id: "s17", topic: "branch", title: "Gshare 逐项更新与新增存储开销",
    source: "易错点专项", kind: "自编练习",
    q: "一个按 PC 索引的基线预测器已有 8 个两位饱和计数器。改为 Gshare，复用原表，新增 3 位 GHR。索引为 PC[4:2] XOR GHR，初始 GHR = 011，全部计数器为 01。每次解析后先按实际结果更新查到的计数器，再把 GHR 左移一位，低位填 T = 1、N = 0，仅保留 3 位。各分支依次解析，无重叠。求每次预测、准确率、总存储位数及相对基线的新增位数。只计 PHT 与 GHR。",
    en: "Convert an eight-entry PC-indexed two-bit predictor to gshare, reusing its table. Index by PC[4:2] XOR the 3-bit GHR. Start with GHR = 011 and all counters at 01. Resolve branches serially, updating the selected counter before shifting the outcome into the low bit of the GHR. Trace predictions, accuracy, total storage and additional storage relative to the baseline. Count only the PHT and GHR.",
    given: [["次序", "PC[4:2]", "实际"], ["1", "101", "T"], ["2", "101", "T"], ["3", "101", "N"], ["4", "000", "T"]],
    steps: ["第一次用 101 XOR 011 = 110，访问 PHT[6]。旧值 01 预测 N，实际 T，改为 10，GHR 变成 111。", "第二次索引变为 010，PHT[2] 首次使用，依旧预测 N。第三次索引仍为 010，计数器已经变成 10，预测 T 却遇到 N，退回 01。", "第四次 PC 位段变成 000，和 110 异或后再次命中 PHT[6]。第一次留下的 10 预测 T，这次正确。不同 PC 能共享同一表项。", "基线已有 8 × 2 = 16 bit。新设计共有 16 + 3 = 19 bit，新增 3 bit。异或逻辑计算出的索引不需为每个表项永久存储。"],
    table: [["次序", "旧 GHR", "索引", "计数器", "预测 / 实际", "新 GHR"], ["1", "011", "6", "01 → 10", "N / T", "111"], ["2", "111", "2", "01 → 10", "N / T", "111"], ["3", "111", "2", "10 → 01", "T / N", "110"], ["4", "110", "6", "10 → 11", "T / T", "101"]],
    answer: "预测为 N、N、T、T，准确率 1/4。总共 19 bit，相对基线新增 3 bit。",
    trap: "题目问 additional bits 时要扣除原有存储。若是从零构造预测器，才按这道题的总位数回答。"
  },
  {
    id: "s18", topic: "cache", title: "逐次追踪脏位，计算整块读写流量",
    source: "易错点专项", kind: "自编练习",
    q: "直接映射 Cache 初始为空，只有两行，每行 16 B。采用写回和写分配，读写缺失均整块读入，脏块逐出时整块写回。依次执行 W0、W4、R32、W16、R0、W32、R20，数字均为十进制字节地址，每次只访问 1 B。求命中数、从下级读入的字节数、写回字节数和双向总流量。若最后额外写回所有驻留脏行，总流量如何变化？",
    en: "An empty two-line direct-mapped cache has 16-byte lines with write-back and write-allocate. All misses fetch a full line and dirty evictions write a full line. Perform one-byte accesses W0, W4, R32, W16, R0, W32, R20 at decimal addresses. Count hits, bytes fetched, bytes written back and total traffic, before and after a final flush of resident dirty lines.",
    steps: ["用地址整除 16 得到块号 0、0、2、1、0、2、1。块 0 和块 2 争第 0 行，块 1 去第 1 行。", "W0 调入块 0 并置脏，W4 命中同一块。R32 逐出脏块 0，此时只有一次 16 B 写回。W16 将块 1 装进第 1 行并置脏。", "R0 替换干净的块 2，W32 又替换干净的块 0 并置脏。R20 命中块 1，普通读不会清掉脏位。", "总计 5 次调入，读流量 80 B，加一次写回共 96 B。最后若要求清空脏行，还要把块 2 与块 1 写回，额外 32 B。"],
    table: [["操作", "块号", "结果", "第 0 行", "第 1 行", "下级流量"], ["W0", "0", "缺失", "0 脏", "空", "读 16 B"], ["W4", "0", "命中", "0 脏", "空", "—"], ["R32", "2", "缺失", "2 净", "空", "写 16 B，读 16 B"], ["W16", "1", "缺失", "2 净", "1 脏", "读 16 B"], ["R0", "0", "缺失", "0 净", "1 脏", "读 16 B"], ["W32", "2", "缺失", "2 脏", "1 脏", "读 16 B"], ["R20", "1", "命中", "2 脏", "1 脏", "—"]],
    answer: "2 次命中。结束时读入 80 B、写回 16 B，合计 96 B。额外清空脏行后写回总量为 48 B，双向共 128 B。",
    trap: "一次写命中可能不产生下级流量，一次读缺失却可能触发脏行写回。最后是否冲刷 Cache 必须看题设。"
  },
  {
    id: "s19", topic: "cache", title: "两级 AMAT、全局缺失率与临界命中率",
    source: "易错点专项", kind: "自编练习",
    q: "L1 查询 1 ns，缺失率 5%。可选 L2 每次查询 5 ns，局部命中率 80%。访问主存再花 100 ns。各级串行，时间均为增量，无写回开销。若 CPU 发出 10 000 次访问，求 L2 访问数、主存访问数、L2 全局缺失率、有无 L2 的 AMAT 和访存加速比。再反推加装 L2 要严格变快时，其局部命中率 h 应满足什么条件？",
    en: "L1 takes 1 ns and misses 5% of the time. An optional L2 adds 5 ns per lookup and has an 80% local hit rate. Main memory adds 100 ns. Accesses are serial with no write-back cost. For 10,000 CPU references, find L2 accesses, memory accesses, global L2 miss rate, AMAT with and without L2 and the memory-access speedup. Derive the strict break-even condition on the L2 local hit rate h.",
    steps: ["10 000 次访问中有 500 次到 L2，其中 20% 即 100 次到主存。L2 局部缺失率是 100/500 = 20%，全局缺失率是 100/10 000 = 1%。", "有 L2 时，AMAT = 1 + 0.05 × 5 + 0.01 × 100 = 2.25 ns。等价写法为 1 + 0.05 × (5 + 0.2 × 100)。", "没有 L2 时，AMAT = 1 + 0.05 × 100 = 6 ns。访存加速比为 6/2.25 = 8/3。", "在每次 L1 缺失后比较两条路径。要严格变快，5 + (1 − h) × 100 < 100，解得 h > 5%。等于 5% 只能打平。"],
    table: [["层级", "次数", "每次新增", "平均贡献"], ["L1", "10 000", "1 ns", "1 ns"], ["L2", "500", "5 ns", "0.25 ns"], ["主存", "100", "100 ns", "1 ns"]],
    answer: "L2 访问 500 次，主存 100 次，L2 全局缺失率 1%。有 L2 为 2.25 ns，无 L2 为 6 ns，访存加速 8/3 倍。严格变快要求 h > 5%。",
    trap: "忽略每次进入 L2 的查询时间会误算成 2 ns。给出全局缺失率时，也不要把 L1 缺失率再乘一遍。"
  },
  {
    id: "s20", topic: "dram", title: "行冲突首字延迟与 64 B 的传输时间",
    source: "易错点专项", kind: "自编练习",
    q: "一个 DDR 通道时钟为 1 600 MHz，每个传输沿提供 64 bit。请求读 64 B，目标 Bank 打开了另一行，当前可立即 PRE。tRP、tRCD、CL 均为 16 个完整时钟周期。忽略其他限制，求理论带宽、行冲突的首数据延迟、传送 64 B 占用总线的时间，以及从发 PRE 到最后一个数据传输时隙结束的总时间。若为行命中，总时间是多少？",
    en: "A DDR channel runs at a 1,600 MHz clock and transfers 64 bits per edge. A 64-byte request conflicts with the open row. PRE can issue now. tRP, tRCD and CL are 16 full clock cycles each. Ignore all other constraints. Find peak bandwidth, conflict latency to first data, burst occupancy and time through the end of the final transfer slot. Repeat the total for a row hit.",
    steps: ["时钟周期为 1/1.6 GHz = 0.625 ns。双沿传输给出 3 200 MT/s，每次 8 B，峰值带宽为 25.6 GB/s。", "每个时序参数都按完整时钟计，16 × 0.625 = 10 ns。行冲突要 PRE、ACT、READ，首数据在 10 + 10 + 10 = 30 ns 开始传输。", "64 B 需要 8 个传输时隙，每个时隙半拍。总线占用 4 拍 = 2.5 ns。最后一个时隙结束时总计 32.5 ns。", "行命中可直接发 READ，首数据延迟只剩 10 ns，完成 64 B 需 12.5 ns。"],
    table: [["路径", "PRE", "ACT", "READ", "首数据开始", "传输结束"], ["冲突", "0", "10 ns", "20 ns", "30 ns", "32.5 ns"], ["命中", "—", "—", "0", "10 ns", "12.5 ns"]],
    answer: "峰值 25.6 GB/s。行冲突首数据 30 ns，总线占用 2.5 ns，总计 32.5 ns。行命中总计 12.5 ns。",
    trap: "DDR 的双沿只用于计算数据传输率。CL 等参数以完整时钟周期计。最后一个时隙开始和结束还相差半拍。"
  },
  {
    id: "s21", topic: "branch", title: "gem5 实验分析：更准的预测器一定更快吗？",
    source: "2024 秋 · Project 2 · 分支预测", kind: "自编练习",
    q: "仿照 gem5 实验，给出两组自编数据。两次运行都提交 100 万条指令，其中 20 万条为条件分支，频率相同。除预测相关开销外，基础 CPI 为 0.8。每次误预测额外耗时 15 拍。B 的查询时延还使每条条件分支平均增加 0.5 拍，开销均不重叠。求两组预测准确率、误预测 MPKI、CPI 和 IPC。若要让 B 严格快于 A，额外查询代价最多能到多少？",
    en: "In two synthetic gem5-style runs, each retires 1 million instructions including 200,000 conditional branches at the same frequency. Base CPI is 0.8. Each misprediction adds 15 cycles. B also pays 0.5 extra cycles per conditional branch. Assume additive costs. Find accuracy, misprediction MPKI, CPI and IPC, then derive the extra lookup cost at which B breaks even.",
    given: [["预测器", "条件分支误预测数", "每条分支额外查询开销"], ["A", "10 000", "0 拍"], ["B", "5 000", "0.5 拍"]],
    steps: ["准确率以条件分支为分母。A 为 1 − 10 000/200 000 = 95%，B 为 97.5%。MPKI 以每千条退休指令为分母，分别为 10 与 5。", "A 总周期为 800 000 + 10 000 × 15 = 950 000，CPI = 0.95，IPC ≈ 1.053。", "B 少了 5 000 次误预测，省下 75 000 拍，但额外查询花去 200 000 × 0.5 = 100 000 拍。总周期 975 000，CPI = 0.975，IPC ≈ 1.026。", "令每条条件分支额外查询成本为 d。只有 200 000d < 75 000，B 才更快，即 d < 0.375 拍。真实对照实验还要固定输入、CPU 模型、测量区间与存储配置。"],
    table: [["设计", "准确率", "MPKI", "CPI", "IPC"], ["A", "95%", "10", "0.95", "1.053"], ["B", "97.5%", "5", "0.975", "1.026"]],
    answer: "A 更快。B 的误预测数减半，但查询开销抵消了收益。0.375 拍时打平，严格胜出须低于该值。",
    trap: "误预测率和 MPKI 的分母不同。额外时延来自题设的假想设计，不能当成实验的实测结论。"
  },
  {
    id: "s22", topic: "cache", title: "ChampSim 实验分析：预取准确率、覆盖率与 IPC",
    source: "2026 秋 · Project 3 · Part 2", kind: "自编练习",
    q: "下表是按实验指标构造的示例，各组使用相同平台和 120 万条退休指令的测量窗口。用 L1D 的计数器计算 Accuracy = useful/issued，Coverage estimate = useful/(useful + demand_misses)，并求 IPC、相对禁用预取的加速比。禁用时两种预取比率均记为 N/A。选出本次最快方案，并提出两项能检验性能差异原因的后续测量。",
    en: "Use these synthetic L1D counters from identical platforms and 1.2 million retired instructions per run. Compute useful/issued, useful/(useful + demand_misses), IPC and speedup over no prefetch. Report both prefetch ratios as N/A for the disabled run. Identify the fastest setup and propose two follow-up measurements.",
    given: [["方案", "cycles", "issued", "useful", "demand_misses"], ["禁用", "1 000 000", "0", "0", "10 000"], ["A", "960 000", "4 000", "3 600", "6 400"], ["B", "800 000", "10 000", "7 000", "3 000"]],
    steps: ["固定窗口下 IPC = 1 200 000/周期数，三组依次为 1.2、1.25、1.5。相对禁用时的加速比分别为 1、1.25/1.2 ≈ 1.042、1.5/1.2 = 1.25。", "A 的预取准确率为 3 600/4 000 = 90%，估计覆盖率为 3 600/(3 600 + 6 400) = 36%。", "B 的准确率为 7 000/10 000 = 70%，估计覆盖率为 7 000/(7 000 + 3 000) = 70%。尽管准确率较低，B 产生更多有用预取，且实测周期最少。", "可继续测每千条指令的下级读流量，检查额外预取是否挤占带宽。再测需求访问等待周期或未完成请求合并数，判断预取能否及时隐藏延迟。仅凭当前计数无法确认因果。"],
    table: [["方案", "Accuracy", "Coverage", "IPC", "加速比"], ["禁用", "N/A", "N/A", "1.20", "1.000"], ["A", "90%", "36%", "1.25", "1.042"], ["B", "70%", "70%", "1.50", "1.250"]],
    answer: "本次 B 最快，相对禁用加速 1.25 倍。A 的准确率最高，但估计覆盖率只有 36%。",
    trap: "实验的覆盖率是估计量。正在途中的预取与需求读合并时，同一个访问可能同时贡献 useful 和 demand_misses，不能把它当作严格的缺失消除比例。"
  },
  {
    id: "s23", topic: "ooo", title: "同一地址的不同字节如何从写队列前递？",
    source: "易错点专项", kind: "自编练习",
    q: "小端系统中，A 处对齐的 32 位字为 0x11223344。表中操作按程序顺序列出。所有地址已知，写均未提交。硬件支持逐字节从多个较老 Store 取值，并与未被覆盖的 Cache 字节合并。除 S3 的数据较晚就绪外，其他数据均可用。求 L1、L2 能否在 S3 就绪前完成，以及各自最终读出的 32 位字。S3 就绪后写入值见表。",
    en: "In a little-endian machine, the aligned 32-bit word at A is 0x11223344. Operations are in program order. All addresses are known and no stores have committed. Loads may merge bytes from multiple older stores and the cache. Only S3's data is delayed. Can each load finish before S3 becomes ready? What 32-bit words do they eventually read?",
    given: [["次序", "操作"], ["S1", "半字 0xAABB → A"], ["S2", "字节 0xCC → A + 1"], ["L1", "读取 A 处整字"], ["S3", "字节 0xDD → A + 2"], ["L2", "读取 A 处整字"], ["S4", "字节 0xEE → A"]],
    steps: ["把原字按地址从低到高写成 44、33、22、11。S1 只写最低两个字节，变为 BB、AA。S2 更近，覆盖 A + 1，得到 BB、CC。", "对 L1，S3 和 S4 都在它之后。L1 可以用 S1、S2 及 Cache 组成 BB、CC、22、11，不用等 S3。", "对 L2，A + 2 的最新较老写是 S3。即便 Cache 里有 22，也必须等 S3 的 DD。S4 比 L2 年轻，不能覆盖它在 A 处看到的 BB。", "把各字节按高地址在左的十六进制顺序重写，L1 得 0x1122CCBB，L2 得 0x11DDCCBB。"],
    table: [["地址", "L1 来源", "L1 值", "L2 来源", "L2 值"], ["A", "S1", "BB", "S1", "BB"], ["A + 1", "S2", "CC", "S2", "CC"], ["A + 2", "Cache", "22", "S3", "DD"], ["A + 3", "Cache", "11", "Cache", "11"]],
    answer: "L1 可提前完成，结果 0x1122CCBB。L2 必须等待 S3，结果 0x11DDCCBB。",
    trap: "每个字节分别寻找最近的较老写。若实际硬件不支持多来源合并，可能需多等几拍，但程序要求的值不变。"
  },
  {
    id: "s24", topic: "ooo", title: "分支误预测时恢复 RAT，处理错误路径上的异常",
    source: "易错点专项", kind: "自编练习",
    q: "初始 RAT 为 r1 → p1、r2 → p2、r3 → p3，空闲集合为 {p4, p5, p6, p7}，每次分配最小编号。I1 已重命名但尚未提交，B 随后建立 RAT 和空闲集合检查点。表中 I2、I3 是预测路径，I2 写回后 I3 报告缺页，随后 B 证实误预测。期间没有指令提交。求检查点、误预测前后两份 RAT 及恢复后的空闲集合。是否交付缺页？I1 日后正常提交时释放谁？",
    en: "Initially r1, r2, r3 map to p1, p2, p3 and the free set is {p4,p5,p6,p7}. Allocate the lowest free number. After I1 is renamed, branch B saves a RAT and free-set checkpoint. Predicted-path I2 writes back and I3 reports a page fault before B resolves as mispredicted. Nothing commits in this interval. Trace the mappings, free set, fault disposition and register released when I1 later commits.",
    given: [["顺序", "操作"], ["I1", "add r1, r2, r3"], ["B", "条件分支，建立检查点"], ["I2", "sub r2, r1, r3"], ["I3", "lw r1, 0(r2)"]],
    steps: ["I1 分配 p4 存放新 r1，旧 p1 留给可能的恢复。B 不写寄存器，保存的映射依次为 (p4, p2, p3)，空闲集合为 {p5, p6, p7}。", "I2 读 p4 和 p3，目的 r2 改到 p5。I3 以 p5 为地址源并为 r1 申请 p6。此时映射为 (p6, p5, p3)，只剩 p7 空闲。", "B 误预测时只清除它之后的 I2 和 I3。恢复检查点就能保留更老的 I1，收回 p5、p6。I2 虽已写回，结果并未成为架构状态。", "I3 的缺页仍只是 ROB 中的记录，随错误路径撤销，无须交付。I1 之后正常提交，释放的是被它取代的 p1，p4 继续保存有效的 r1。"],
    table: [["时刻", "r1", "r2", "r3", "空闲集合"], ["初始", "p1", "p2", "p3", "p4 p5 p6 p7"], ["B 检查点", "p4", "p2", "p3", "p5 p6 p7"], ["I2 后", "p4", "p5", "p3", "p6 p7"], ["I3 后", "p6", "p5", "p3", "p7"], ["B 恢复", "p4", "p2", "p3", "p5 p6 p7"]],
    answer: "恢复为 (p4, p2, p3)，空闲集合 {p5, p6, p7}。错误路径的缺页不交付。I1 提交时释放 p1。",
    trap: "恢复到分支时的检查点和恢复到最后提交状态有区别。这里 I1 更老但未提交，误预测恢复仍应保留它。"
  }
];

window.PRACTICE.push(
  {
    id:"s25",topic:"ooo",title:"记分牌为何推迟年轻指令的写回？",kind:"自编练习",source:"L3 · 记分牌与 Tomasulo",
    q:"经典记分牌从第 1 拍开始每拍按序发射 1 条。功能单元独立，各阶段分拍。发射后的下一拍起，两个源都就绪时一起读取，下一拍开始执行，完成后下一拍申请写回。写回结果下一拍可读。若有 WAR，须等老指令读完后下一拍才能写。初始源均就绪，每拍至多一次写回。填表并解释 I3 何时能写 F6。若改用保留站，何时可以保存旧 F6？",
    en:"A classic scoreboard issues one instruction per cycle in order from cycle 1. Functional units are independent. Read both operands together at least one cycle after issue, execute starting the next cycle, then request writeback one cycle after completion. Writes are readable the next cycle. A younger writer must wait until the cycle after every older reader has read. Allow one write per cycle and ready initial sources. Schedule the instructions and explain the WAR on F6. When could a reservation station capture the old F6?",
    given:[["指令","操作","执行拍数"],["I1","MUL F2, F8, F10","5"],["I2","DIV F4, F2, F6","6"],["I3","ADD F6, F12, F14","2"]],
    steps:["先排 I1。第 1 拍发射，第 2 拍读数，第 3 到 7 拍执行，第 8 拍写回。I2 最早在第 9 拍拿到 F2。","I2 第 2 拍已发射，但必须同时读取 F2 和 F6。即使旧 F6 早就绪，第 9 拍之前也未读出。因此 I3 和 I2 之间的 WAR 尚未解除。","I3 第 3 拍发射，第 4 拍读取两个独立源，第 5 至 6 拍执行。若第 7 拍立即写回 F6，I2 就会读到错误版本。须等到第 10 拍写回。","I2 第 9 拍读完，执行占第 10 至 15 拍，第 16 拍写回。若用 Tomasulo，I2 在第 2 拍进入保留站时就能保存已就绪的旧 F6，同时用标签等待 F2。"],
    table:[["指令","发射","读数","执行","写回"],["I1","1","2","3–7","8"],["I2","2","9","10–15","16"],["I3","3","4","5–6","10"]],
    answer:"记分牌下，I3 第 10 拍写回。保留站可在第 2 拍捕获旧 F6，从而解除这条 WAR 约束。",
    trap:"I3 等的是 I2 读完旧值。若等 I2 整条除法执行完才写，便多等了 6 拍。"
  },
  {
    id:"s26",topic:"cache",title:"树形 PLRU 和真 LRU 会换掉同一行吗？",kind:"自编练习",source:"L4 · 替换算法",
    q:"四路满组，从左至右为 A、B、C、D。树形 PLRU 按根、左子树、右子树记录位，0 表示左边更旧，1 表示右边更旧。初值 000，随后依次命中 A、B、C、D、A。列出每次访问后的三位状态。下一次缺失，PLRU 和真 LRU 分别淘汰谁？",
    en:"A full four-way set has leaves A, B, C, D from left to right. Tree PLRU stores bits in root, left, right order. Zero points to the older left child and one to the older right child. Starting at 000, hit A, B, C, D and A. Trace the bits and compare the next victim with exact LRU.",
    steps:["根区分 AB 与 CD，左子树区分 A 与 B，右子树区分 C 与 D。每次命中，把路径上的位设为指向另一侧。","先触碰 A、B，根保持指向右侧，左子树先指 B 后指 A。触碰 C、D 后，根指向左侧，右子树先指 D 后指 C。","最后碰 A 得 110。顺着根的 1 到 CD，再按右子树的 0 选 C。真 LRU 按最后一次访问排序，B 在第 2 步后就没有用过。"],
    table:[["访问","根","AB","CD","此时 PLRU 候选"],["初始","0","0","0","A"],["A","1","1","0","C"],["B","1","0","0","C"],["C","0","0","1","A"],["D","0","0","0","A"],["A","1","1","0","C"]],
    answer:"PLRU 淘汰 C，真 LRU 淘汰 B。按从旧到新，真 LRU 的次序为 B、C、D、A。",
    trap:"路径上的位直接设为指向另一边。若它本来就指向另一边，则保持不变。"
  },
  {
    id:"s27",topic:"perf",title:"MIPS 零寄存器与负分支偏移",kind:"自编练习",source:"L2 · MIPS",
    q:"经典 MIPS32，按字节编址，忽略延迟槽。R1 初值为 5。执行表中指令。求 R0、R2、分支方向和目标地址，若未跳转则下条指令在哪里？",
    en:"Assume byte-addressed MIPS32 with no delay slot and R1 initially 5. Execute the listed instructions. Find R0, R2, the branch outcome, target and fall-through address. The branch field is the encoded 16-bit immediate.",
    given:[["PC","指令或编码字段"],["0x0FF8","ADDI R0, R1, 20"],["0x0FFC","ADDI R2, R0, 5"],["0x1000","BEQ R1, R2, imm16 = 0xFFFC"]],
    steps:["向 R0 的写入会被丢弃。第一条算术结果虽为 25，R0 仍读作 0。第二条写入 R2 = 0 + 5 = 5。","R1 与 R2 相等，所以分支实际跳转。自然顺序地址是 PC + 4 = 0x1004。","0xFFFC 作为 16 位补码是 −4。位移以指令为单位，乘 4 得 −16 字节。0x1004 − 0x10 = 0x0FF4。"],
    answer:"R0 = 0，R2 = 5，方向为 T，目标为 0x0FF4。若不跳转，顺序地址为 0x1004。",
    trap:"先符号扩展，再转换成字节。MIPS 条件分支的基准是 PC + 4，不能把这条规则直接套给 RISC-V。"
  },
  {
    id:"s28",topic:"cache",title:"VIPT 需要多少路才能用页内位查组？",kind:"自编练习",source:"L4 · 地址翻译与 Cache",
    q:"一个 VIPT L1 数据缓存容量 64 KiB，行大小 64 B，最小页 4 KiB，物理地址 40 位。按常规连续低位索引，不采用页着色或别名修正。8 路能否仅用页内位并行查组与查 TLB？最少需要多少路，此时物理标签多少位？",
    en:"A virtually indexed, physically tagged L1 has 64 KiB of data, 64 B lines, 4 KiB minimum pages and 40-bit physical addresses. Assume conventional contiguous low-order indexing, no page coloring and no synonym handling. Can eight ways keep the set index within the page offset? Find the minimum associativity and physical tag width at that point.",
    steps:["虚实地址共有的页内偏移为 log₂ 4096 = 12 位。块内偏移先用去 6 位，还剩 6 位可选组，最多 64 组。","8 路时共 65536 / (64 × 8) = 128 组，需要 7 位索引，和块内偏移合计 13 位。超出的那一位可能因虚拟别名而不同。","共有 1024 行，最多 64 组，因此至少 16 路。16 路恰有 64 组，物理标签宽度为 40 − 6 − 6 = 28 位。"],
    answer:"8 路不满足。至少 16 路，物理标签 28 位。",
    trap:"可用每路容量做交叉检查。64 KiB / 16 = 4 KiB，刚好等于最小页大小。更大的页只有在系统能保证使用它时才能放宽限制。"
  }
);
