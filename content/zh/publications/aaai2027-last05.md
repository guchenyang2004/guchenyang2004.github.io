---
id: aaai2027-last05
title: "LaST0.5: A Generalist World Action Model with Interaction-Centric Latent Reasoning"
authors: [Xuheng Zhang*, Yiming Zhang*, Jialin Gao*, Hao Chen*, Jiaming Liu*, Ji Li*, Runzhong Huang, Yinxi Wang, Chenyang Gu, Zihan Yang, Yaowei Liu, Zhonghao Yan, Ziyu Guo, Renrui Zhang, Peng Jia, Pheng-Ann Heng, Shanghang Zhang]
venue: AAAI
venueType: conference
year: 2027
acceptanceDate: "2026-11-30"
status: accepted
isFirstAuthor: false
isCoFirst: false
coFirstAuthors: [Xuheng Zhang, Yiming Zhang, Jialin Gao, Hao Chen, Jiaming Liu, Ji Li]
isCorrespondingAuthor: false
tagline: "LaST0.5 通过推理夹爪与物体的交互过程，帮助机器人决定下一步动作。"
keywords: [世界动作模型, 潜在推理, 机器人操控]
featuredImage: /images/publications/last05.png
links:
  arxiv: "https://arxiv.org/abs/2611.14048"
---
机器人即使能预测整个场景的变化，也可能忽略抓取时夹爪与物体之间的细微动作。LaST0.5 利用机械臂末端的运动轨迹和目标物体的位置，学习表示这些局部交互。模型在世界模型与动作策略之间引入潜在推理模块，执行时根据任务进度判断是继续当前动作序列，还是重新规划。LaST0.5 在 LIBERO 上的成功率达到 99.5%，并在真实机器人上完成了拧螺丝、打包装箱等任务。
