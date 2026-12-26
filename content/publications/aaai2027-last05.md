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
tagline: "LaST0.5 helps robots plan their next move by tracking how the gripper interacts with objects."
keywords: [World Action Model, Latent Reasoning, Robot Manipulation]
featuredImage: /images/publications/last05.png
links:
  arxiv: "https://arxiv.org/abs/2611.14048"
---
A robot can predict how a scene will change and still miss the small motions that matter for grasping an object. LaST0.5 learns to represent those interactions using the path of the robot’s end effector and the location of the target object. A latent reasoning module connects the world model to the action policy. During execution, the robot checks its progress to decide whether to continue a planned action sequence or generate a new one. The model achieved a 99.5% success rate on LIBERO and performed tasks such as fastening screws and packing boxes on real robots.
