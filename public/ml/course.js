const COURSE = {
  "pdf": [
    {
      "id": 1,
      "title": "课程简介与机器学习概述",
      "file": "第1讲 课程简介与机器学习概述.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1705088-dt-content-rid-12971933_1/xid-12971933_1",
      "pages": 67
    },
    {
      "id": 2,
      "title": "统计推断方法",
      "file": "第2讲 统计推断方法.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1711662-dt-content-rid-13007636_1/xid-13007636_1",
      "pages": 95
    },
    {
      "id": 3,
      "title": "生成模型",
      "file": "第3讲 生成模型.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1715194-dt-content-rid-13059452_1/xid-13059452_1",
      "pages": 105
    },
    {
      "id": 4,
      "title": "Logistic回归",
      "file": "第4讲 Logistic回归.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1717382-dt-content-rid-13128956_1/xid-13128956_1",
      "pages": 92
    },
    {
      "id": 5,
      "title": "线性回归",
      "file": "第5讲 线性回归.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1720115-dt-content-rid-13226180_1/xid-13226180_1",
      "pages": 89
    },
    {
      "id": 6,
      "title": "多层感知机",
      "file": "第6讲 多层感知机.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1722020-dt-content-rid-13310162_1/xid-13310162_1",
      "pages": 90
    },
    {
      "id": 7,
      "title": "卷积神经网络",
      "file": "第7讲 卷积神经网络.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1723983-dt-content-rid-13401468_1/xid-13401468_1",
      "pages": 85
    },
    {
      "id": 8,
      "title": "序列神经网络模型",
      "file": "第8讲 序列神经网络模型.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1725704-dt-content-rid-13480450_1/xid-13480450_1",
      "pages": 95
    },
    {
      "id": 9,
      "title": "非参数模型",
      "file": "第9讲 非参数模型.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1727341-dt-content-rid-13555042_1/xid-13555042_1",
      "pages": 103
    },
    {
      "id": 10,
      "title": "泛化理论与分类器集成",
      "file": "第10讲 泛化理论与分类器集成.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1728568-dt-content-rid-13617999_1/xid-13617999_1",
      "pages": 75
    },
    {
      "id": 11,
      "title": "聚类分析",
      "file": "第11讲 聚类分析.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1730245-dt-content-rid-13704469_1/xid-13704469_1",
      "pages": 97
    },
    {
      "id": 12,
      "title": "隐变量模型、EM算法及应用",
      "file": "第12讲 隐变量模型、EM算法及应用.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1731960-dt-content-rid-13804822_1/xid-13804822_1",
      "pages": 85
    },
    {
      "id": 13,
      "title": "表示学习",
      "file": "第13讲 表示学习.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1732868-dt-content-rid-13851043_1/xid-13851043_1",
      "pages": 87
    },
    {
      "id": 14,
      "title": "强化学习",
      "file": "第14讲 强化学习.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1734089-dt-content-rid-13912820_1/xid-13912820_1",
      "pages": 82
    },
    {
      "id": 15,
      "title": "机器学习引论复习_2026",
      "file": "机器学习引论复习_2026.pdf",
      "url": "https://course.pku.edu.cn/bbcswebdav/pid-1736223-dt-content-rid-14038062_1/xid-14038062_1",
      "pages": 10
    }
  ],
  "sections": [
    "基础入门",
    "分类与回归",
    "神经网络",
    "经典方法",
    "无监督学习",
    "表示与决策"
  ],
  "lessons": [
    {
      "id": 1,
      "lead": "机器学习（Machine Learning，ML）研究如何利用数据或交互经验改善系统在特定任务上的表现。本讲从学习问题的定义出发，区分模型、训练算法和评价指标，最后讨论如何估计模型的泛化能力。",
      "tags": [
        "学习任务",
        "假设空间",
        "泛化与正则化",
        "梯度"
      ],
      "sections": [
        {
          "title": "机器学习的基本定义",
          "en": "Machine Learning",
          "definition": "对于任务 $T$ 和性能指标 $P$，若一个计算机程序通过经验 $E$，使其在任务 $T$ 上由 $P$ 衡量的性能得到改善，就称该程序从经验 $E$ 中学习。",
          "body": [
            "**任务**（task）规定系统需要完成的工作。**经验**（experience）是学习时可利用的信息。**性能指标**（performance measure）规定评价任务完成质量的量化标准。",
            "以手写数字识别为例，$T$ 是将一幅图像分到 0 至 9 中的一个类别，$E$ 是带数字标注的训练图像，$P$ 可取独立测试集上的分类准确率。评价学习效果时需保持任务和评价标准一致。"
          ],
          "formula": "$$\\mathrm{Accuracy}=\\frac{N_{\\mathrm{correct}}}{N}$$",
          "note": "准确率是分类任务的一种性能指标。$N$ 是评价样本总数，$N_{\\mathrm{correct}}$ 是正确分类的样本数。若选择错误率作为指标，则数值越低表示性能越好。",
          "page": 24
        },
        {
          "title": "样本、特征与标签",
          "en": "Sample, Feature and Label",
          "definition": "样本是数据集中的一个观测对象。特征是对该对象某一属性的表示。标签是监督学习中与输入相对应的目标输出。",
          "body": [
            "**特征向量** $x_i$ 由第 $i$ 个样本的 $D$ 个数值特征按固定次序组成。$\\mathbb R$ 表示实数集，$\\mathbb R^D$ 表示所有含 $D$ 个实数分量的向量构成的空间。本课默认向量是列向量，$^\\top$ 表示转置。",
            "**输入空间** $\\mathcal X$ 是所有可能输入的集合，**输出空间** $\\mathcal Y$ 是所有可能目标值的集合。$y_i$ 表示观测到的真实标签，$\\hat y_i$ 表示模型预测值。训练时已知的 $y_i$ 不应作为待预测样本的输入特征。"
          ],
          "formula": "$$\\mathcal D=\\{(x_i,y_i)\\}_{i=1}^{N},\\qquad x_i=(x_{i1},\\ldots,x_{iD})^\\top\\in\\mathbb R^D$$",
          "note": "$\\mathcal D$ 表示数据集，$N$ 是样本数，$D$ 是每个样本的特征数。$x_{ij}$ 的第一个下标指样本，第二个下标指特征。",
          "page": 26
        },
        {
          "title": "监督学习与无监督学习",
          "en": "Supervised and Unsupervised Learning",
          "definition": "监督学习根据带标签的训练样本学习输入与输出之间的关系。无监督学习利用未给出任务标签的样本，估计数据分布或发现数据的内在结构。",
          "body": [
            "在监督学习中，可以直接学习预测函数 $f$，也可以学习给定输入时输出的条件分布 $p(y\\mid x)$。训练过程中可以用预测值与真实标签之间的差异来调整模型。",
            "典型的无监督任务包括**聚类**和**降维**。聚类按相似性把样本划分为若干组。降维将高维输入映射到较低维的表示，同时尽量保留指定的信息。另一个重要范式是**强化学习**，智能体依据与环境交互获得的奖励学习决策策略，详见第 14 讲。"
          ],
          "formula": "$$\\mathcal D_{\\mathrm{sup}}=\\{(x_i,y_i)\\}_{i=1}^N,\\qquad \\mathcal D_{\\mathrm{unsup}}=\\{x_i\\}_{i=1}^N$$",
          "note": "两种学习方式的区别取决于训练时提供的信息。符号 $\\mathrm{sup}$、$\\mathrm{unsup}$ 在此分别表示监督和无监督。",
          "page": 29
        },
        {
          "title": "分类与回归",
          "en": "Classification and Regression",
          "definition": "分类是预测离散类别的监督学习任务。回归是预测数值型目标的监督学习任务，通常将目标建模为连续变量。",
          "body": [
            "**二分类**只有两个可能的类别，常编码为 $0,1$ 或 $-1,+1$。**多分类**有三个或更多类别。若模型输出每个类别的概率，在各类误分类代价相等时，通常选择概率最大的类别。",
            "回归中的数值差异有实际大小意义。分类中的类别编号只起标识作用，任意交换编号不改变任务。例如手写数字识别的目标是识别符号的类别，因此它是分类任务。"
          ],
          "formula": "$$\\begin{aligned}\\text{分类}\\quad &f:\\mathcal X\\to\\{1,\\ldots,K\\}\\\\ \\text{回归}\\quad &f:\\mathcal X\\to\\mathbb R\\end{aligned}$$",
          "note": "$K$ 为类别数。这里列出的是单标签分类和标量回归。箭头左侧表示输入空间，右侧表示输出空间。",
          "page": 27
        },
        {
          "title": "假设、假设空间与模型参数",
          "en": "Hypothesis, Hypothesis Space and Parameters",
          "definition": "假设是一个候选预测函数。假设空间是学习算法允许选择的所有候选函数的集合。参数化模型用一组参数来指定集合中的具体函数。",
          "body": [
            "**模型**描述输入与输出之间可能存在的关系。在线性回归中，常取 $h_\\theta(x)=w^\\top x+b$，其中 $w$ 是权重向量，$b$ 是截距，二者统称为模型参数 $\\theta=(w,b)$。这里 $w^\\top x=w_1x_1+\\cdots+w_Dx_D$ 是各特征的加权和，称为向量 $w$ 与 $x$ 的内积。",
            "**学习算法**是根据训练数据选择假设的计算方法。模型确定了可以选择哪些函数，学习算法规定如何根据训练样本确定其中一个函数。"
          ],
          "formula": "$$\\mathcal H=\\{h_\\theta:\\mathcal X\\to\\mathcal Y\\mid\\theta\\in\\Theta\\},\\qquad \\hat y=h_\\theta(x)$$",
          "note": "$\\Theta$ 表示参数的允许取值集合。$\\theta$ 是模型参数，$\\mathcal H$ 是函数集合，$h_\\theta$ 是选定参数后得到的一个函数。",
          "page": 32
        },
        {
          "title": "设计矩阵与线性预测",
          "en": "Design Matrix and Linear Prediction",
          "definition": "设计矩阵是按约定排列各样本特征得到的矩阵。本课程把每个样本的特征向量转置为一行，每一列对应一个特征。",
          "body": [
            "**内积**是两个同维向量对应分量乘积之和。因此 $x_i^\\top w=\\sum_{j=1}^{D}x_{ij}w_j$ 是一个实数。求和符号 $\\sum$ 表示将下标从起始值到终止值的各项相加。",
            "矩阵乘法把这一运算同时应用于所有样本。$Xw$ 的第 $i$ 个分量是 $x_i^\\top w$。也可以在 $X$ 左侧加一列 1，把截距 $b$ 并入扩充后的参数向量。"
          ],
          "formula": "$$X=\\begin{bmatrix} x_1^\\top\\\\ \\vdots\\\\x_N^\\top\\end{bmatrix}\\in\\mathbb R^{N\\times D},\\qquad \\hat y=Xw+b\\mathbf 1_N$$",
          "note": "$w$ 为 $D$ 维列向量，$\\mathbf 1_N$ 为 $N$ 维全 1 列向量。$Xw$ 和预测向量 $\\hat y$ 都有 $N$ 个分量。",
          "page": 35
        },
        {
          "title": "损失函数与经验风险",
          "en": "Loss Function and Empirical Risk",
          "definition": "损失函数 $\\ell(\\hat y,y)$ 衡量单个预测值与真实值之间的差异。经验风险是模型在给定样本集上的平均损失。",
          "body": [
            "回归常用**平方损失** $(\\hat y-y)^2$。若残差定义为 $e_i=y_i-\\hat y_i$，则有 $\\mathrm{MSE}=\\frac1N\\sum_i e_i^2$。**最小二乘法**选择使残差平方和最小的参数。样本数固定时，这等价于最小化均方误差。线性回归的最小二乘解可以通过解线性方程组求得。",
            "分类常用 **0–1 损失**衡量分类错误，预测正确时为 0，错误时为 1，其平均值为错误率。",
            "**目标函数**是训练时实际优化的函数。最小化训练集平均损失称为**经验风险最小化**（ERM）。目标函数也可以包含对模型复杂度的惩罚项。训练时优化的目标与最终的评价指标可以不同。"
          ],
          "formula": "$$\\widehat R_{\\mathcal D}(h)=\\frac1N\\sum_{i=1}^N\\ell\\big(h(x_i),y_i\\big)$$",
          "note": "$\\widehat R_{\\mathcal D}$ 表示由有限样本计算出的平均损失。取平方损失时，上式就是均方误差（Mean Squared Error，MSE）。",
          "page": 33
        },
        {
          "title": "独立同分布与泛化误差",
          "en": "Independent and Identically Distributed Samples and Generalization Error",
          "definition": "独立同分布（i.i.d.）是指各样本彼此独立且服从同一概率分布。泛化误差是固定模型在目标分布产生的新样本上的期望损失。",
          "body": [
            "**训练误差**是在用于拟合模型的数据上计算的经验风险。**测试误差**是在独立测试集上计算的平均损失。若测试数据与目标分布一致，且不参与训练和模型选择，测试误差可以估计泛化误差。",
            "**泛化能力**指模型将训练过程中学到的规律应用于未见样本的能力。测试样本数量有限，即使评价同一个模型，更换测试集也可能得到不同的测试误差。"
          ],
          "formula": "$$R(h)=\\mathbb E_{(X,Y)\\sim p}\\!\\left[\\ell\\big(h(X),Y\\big)\\right]$$",
          "note": "这里 $X,Y$ 表示随机输入与随机输出，$p$ 是二者的联合分布。$\\mathbb E$ 表示按真实概率加权的平均值。概率与期望的定义见第 2 讲。",
          "page": 34
        },
        {
          "title": "模型容量、欠拟合与过拟合",
          "en": "Model Capacity, Underfitting and Overfitting",
          "definition": "模型容量描述假设空间表示不同函数的能力。欠拟合指模型在训练集上的拟合程度仍然不足。过拟合指模型过度适应训练样本的特有变化，导致在新样本上的表现较差。",
          "body": [
            "**验证集**是从可用数据中留出、用于比较候选模型的一组样本。模型在这部分样本上的平均损失称为**验证误差**。",
            "欠拟合时，训练误差和验证误差通常都较高，可能原因有模型容量不足或优化未收敛。过拟合时，训练误差较低，验证误差明显偏高。判断时应使用相同的损失函数，并确认数据划分合理。",
            "对于嵌套的假设空间，若均能求到训练误差的最小值，扩大假设空间后最小训练误差不会增加。该结论不能直接推广到泛化误差。"
          ],
          "formula": "$$\\mathcal H_m=\\left\\{x\\mapsto\\sum_{j=0}^{m}w_jx^j\\right\\},\\qquad \\mathcal H_m\\subseteq\\mathcal H_{m+1}$$",
          "note": "$\\mathcal H_m$ 表示次数不超过 $m$ 的一元多项式函数集合。令新增项的系数为 0 即可保留原有函数，所以提高次数上限扩大了假设空间。",
          "page": 43
        },
        {
          "title": "正则化与超参数",
          "en": "Regularization and Hyperparameters",
          "definition": "正则化是通过引入约束、惩罚或其他训练机制来改善泛化性能的方法。超参数是控制模型结构或学习过程的设置，通常在拟合模型参数前给定。",
          "body": [
            "以带有二范数平方惩罚的线性回归为例，$\\|w\\|_2^2=\\sum_j w_j^2$。增大 $\\lambda$ 会提高大权重对应的目标函数值，因而倾向于选择范数较小的解。下式未对截距施加惩罚。",
            "**模型参数** $w,b$ 由训练数据拟合。正则化系数、多项式的最高次数、神经网络的隐藏层数是常见超参数。正则化过强可能导致欠拟合，需通过验证选择合适强度。"
          ],
          "formula": "$$\\min_{w,b}\\left\\{\\frac1N\\sum_{i=1}^N(w^\\top x_i+b-y_i)^2+\\lambda\\|w\\|_2^2\\right\\}$$",
          "note": "这里按平均损失定义目标，$\\lambda\\ge0$ 是正则化系数。不同教材可能使用损失总和，比较系数时需先统一尺度。",
          "page": 45
        },
        {
          "title": "数据集划分与交叉验证",
          "en": "Training, Validation, Testing and Cross-Validation",
          "definition": "训练集用于估计模型参数，验证集用于选择模型与超参数，测试集用于对选定模型作独立的最终评价。交叉验证是一种通过多次划分训练与验证数据来评估候选模型的方法。",
          "body": [
            "**K 折交叉验证**先留出独立测试集，将其余数据划分为大小近似相等的 $K$ 个互不相交的子集。每轮取一折作验证，其余各折用于训练。每个候选超参数都进行相同的 $K$ 轮评价。",
            "对于误差指标，选择平均验证误差较小的方案。随后可用全部非测试数据重新训练，再用测试集评价。标准化等需要从数据估计参数的步骤也应在每一轮的训练部分单独拟合，以免发生数据泄漏。"
          ],
          "formula": "$$\\mathrm{CV}_K(\\lambda)=\\frac1K\\sum_{k=1}^{K}\\widehat R_{\\mathcal D_k}\\!\\left(h^{(-k)}_\\lambda\\right)$$",
          "note": "$\\mathcal D_k$ 是第 $k$ 折，$h^{(-k)}_\\lambda$ 表示在其余各折上用候选超参数 $\\lambda$ 训练的模型。上式取各折平均误差的算术平均。",
          "page": 50
        },
        {
          "title": "偏导数、梯度与梯度下降",
          "en": "Partial Derivative, Gradient and Gradient Descent",
          "definition": "偏导数描述固定其他自变量时函数对某一变量的变化率。对于可微的实值函数，梯度是由各个一阶偏导数组成的向量。梯度下降是一种沿负梯度方向迭代更新参数的优化方法。",
          "body": [
            "在欧氏空间，若梯度非零，则将负梯度除以它的长度，就得到使方向导数最小的单位向量。因此，对可微目标选取充分小的正步长，沿这一方向移动会减小目标值。步长过大则可能使目标值增加。",
            "在无约束可微优化中，内部局部极小点必须满足梯度为零。满足这一条件的点称为**驻点**，也可能是局部极大点或鞍点。对于可微凸函数，梯度为零足以保证全局最优。"
          ],
          "formula": "$$\\nabla_\\theta L=\\begin{bmatrix}\\partial L/\\partial\\theta_1\\\\\\vdots\\\\\\partial L/\\partial\\theta_d\\end{bmatrix},\\qquad \\theta_{t+1}=\\theta_t-\\eta_t\\nabla_\\theta L(\\theta_t)$$",
          "note": "$L$ 为目标函数，$d$ 为参数个数，$t$ 为迭代次数，$\\eta_t>0$ 是学习率。第 1 讲给出矩阵微分的约定，第 4 讲将其用于分类模型的优化。",
          "page": 58
        },
        {
          "title": "雅可比矩阵、海森矩阵与链式法则",
          "en": "Jacobian, Hessian and Chain Rule",
          "definition": "雅可比矩阵记录向量值函数各输出分量对各输入分量的一阶偏导数。海森矩阵记录标量函数对各对自变量的二阶偏导数。",
          "body": [
            "**链式法则**给出复合函数的导数。标量情形下，若 $u=f(x)$、$L=g(u)$，则 $dL/dx=(dg/du)(du/dx)$。若中间变量有多个分量，需要将各分量的贡献相加。这是第 6 讲反向传播的依据。",
            "本课将标量函数的梯度写成列向量。对二阶连续可微的实值函数，海森矩阵是对称矩阵，也可写成梯度的雅可比矩阵。它反映目标函数在各方向上的局部曲率。"
          ],
          "formula": "$$(J_f)_{ij}=\\frac{\\partial f_i}{\\partial x_j},\\quad (H_L)_{ij}=\\frac{\\partial^2L}{\\partial x_i\\partial x_j},\\quad \\nabla_x L=J_f(x)^\\top\\nabla_u g$$",
          "note": "设 $u=f(x)$，$L=g(u)$。若 $x$ 为 $n$ 维、$u$ 为 $m$ 维，则 $J_f$ 为 $m\\times n$ 矩阵，$\\nabla_u g$ 为 $m$ 维列向量，乘积为 $n$ 维列向量。",
          "page": 59
        }
      ],
      "example": {
        "title": "给定三个训练样本 $(1,1),(2,4),(3,4)$，取一元线性回归模型 $\\hat y=wx+b$。比较 $(w,b)=(1,1)$ 与 $(1.5,0)$ 的训练均方误差，并求最小二乘解。",
        "steps": [
          "明确输入和输出。每个样本的第一项是输入 $x_i$，第二项是标签 $y_i$。已知 $N=3$，经验风险为 $L=\\frac13\\sum_{i=1}^3(wx_i+b-y_i)^2$。",
          "第一组参数对应预测 $(2,3,4)$，故 $L=(1+1+0)/3=2/3$。第二组参数对应预测 $(1.5,3,4.5)$，故 $L=(0.25+1+0.25)/3=1/2$。",
          "令 $L$ 关于 $w,b$ 的偏导数同时为零，约去公共因子 $2/3$。代入 $\\sum x_i=6$、$\\sum y_i=9$、$\\sum x_i^2=14$、$\\sum x_i y_i=21$，得到 $$14w+6b=21,\\qquad 6w+3b=9.$$",
          "解得 $w=1.5$、$b=0$。平方损失关于参数是凸二次函数，且本题的两个方程线性独立，所以这是唯一最小二乘解。要比较泛化能力还需使用独立数据。"
        ]
      },
      "pitfalls": [
        "模型是候选函数的数学描述，学习算法给出估计参数的方法。同一模型可配合不同的学习算法。",
        "训练误差反映样本内拟合程度。仅凭测试误差较高，无法判断是欠拟合、过拟合还是数据分布发生变化。",
        "测试集参与超参数选择后，测试误差可能低估模型在新数据上的误差。"
      ],
      "check": {
        "type": "简答",
        "q": "两个候选模型的训练误差分别为 0.02 和 0.06，验证误差分别为 0.15 和 0.09。若各误差按相同标准计算，应选择哪一个模型？还需要测试集吗？",
        "a": "选择第二个模型，因为它的验证误差更小。验证集已经参与模型选择，仍需独立测试集对最终模型进行评价。"
      },
      "title": "机器学习概述与数学基础",
      "stage": 0
    },
    {
      "id": 2,
      "lead": "统计推断（Statistical Inference）是根据观测样本推断总体分布、未知参数或未来观测值的过程。本讲先定义概率分布及其统计量，再比较最大似然估计、最大后验估计和贝叶斯预测。",
      "tags": [
        "概率分布",
        "熵与 KL 散度",
        "参数估计",
        "贝叶斯预测"
      ],
      "sections": [
        {
          "title": "样本空间、事件与概率",
          "en": "Sample Space, Event and Probability",
          "definition": "随机试验所有可能结果的集合称为**样本空间** $\\Omega$。事件是样本空间中可赋予概率的子集。概率是把事件映射到 $[0,1]$ 的函数 $P$，满足非负性、规范性和可列可加性。",
          "body": [
            "**并集** $A\\cup B$ 表示两个事件中至少一个发生，**交集** $A\\cap B$ 表示两个事件同时发生。若交集为空集 $\\varnothing$，称两事件互斥。一般地，$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$。减去交集的概率，是因为同时属于两个事件的结果已被计入两次。",
            "例如，掷一次均匀六面骰子，$\\Omega=\\{1,2,3,4,5,6\\}$。令 $A=\\{2,4,6\\}$ 表示点数为偶数，$B=\\{4,5,6\\}$ 表示点数大于 3。则 $P(A)=P(B)=1/2$，$P(A\\cap B)=2/6$。"
          ],
          "formula": "$$P(A)\\ge 0,\\quad P(\\Omega)=1,\\quad P\\left(\\bigcup_{i=1}^{\\infty}A_i\\right)=\\sum_{i=1}^{\\infty}P(A_i)\\quad(A_i\\text{ 两两互斥})$$",
          "note": "规范性指全部可能结果构成的事件概率为 1。可列可加性指一列两两互斥事件的并集概率等于各项概率之和，$\\bigcup$ 表示对这列事件取并集。",
          "page": 4
        },
        {
          "title": "条件概率与全概率公式",
          "en": "Conditional Probability and the Law of Total Probability",
          "definition": "**联合概率** $P(A,B)=P(A\\cap B)$ 是事件 $A,B$ 同时发生的概率。若 $P(B)>0$，在已知 $B$ 发生的条件下，$A$ 发生的概率称为条件概率，记为 $P(A\\mid B)$。",
          "body": [
            "条件概率定义可改写为乘法公式 $P(A,B)=P(A\\mid B)P(B)$。对所有互斥情形分别应用乘法公式，再求和，就得到全概率公式。",
            "在上面的骰子试验中，给定 $B$，可能结果缩小到 $\\{4,5,6\\}$，其中两个是偶数。故 $P(A\\mid B)=(2/6)/(3/6)=2/3$。"
          ],
          "formula": "$$P(A\\mid B)=\\frac{P(A,B)}{P(B)},\\qquad P(A)=\\sum_{k=1}^{K}P(A\\mid B_k)P(B_k)$$",
          "note": "全概率公式要求 $B_1,\\ldots,B_K$ 两两互斥、并集为 $\\Omega$ 且各项概率为正。求和符号 $\\sum_{k=1}^K$ 表示将第 1 项到第 $K$ 项依次相加。",
          "page": 5
        },
        {
          "title": "独立与条件独立",
          "en": "Independence and Conditional Independence",
          "definition": "若 $P(A,B)=P(A)P(B)$，称事件 $A$ 与 $B$ 独立。给定概率为正的事件 $C$，若条件联合概率分解为两个条件概率的乘积，称 $A$ 和 $B$ 在给定 $C$ 时条件独立。",
          "body": [
            "独立性讨论一个事件是否提供另一个事件的信息。互斥性讨论两个事件能否同时发生。概率均为正的两个互斥事件不独立。",
            "在骰子试验中，$P(A,B)=1/3$，而 $P(A)P(B)=1/4$。两者不等，故事件 $A$ 和 $B$ 不独立。"
          ],
          "formula": "$$P(A,B\\mid C)=P(A\\mid C)P(B\\mid C)$$",
          "note": "在 $P(B\\mid C)>0$ 时，公式等价于 $P(A\\mid B,C)=P(A\\mid C)$。竖线右侧列出已经给定的条件。",
          "page": 6
        },
        {
          "title": "随机变量与概率分布",
          "en": "Random Variable and Probability Distribution",
          "definition": "实值随机变量是把随机试验的每个结果映射到实数的可测函数 $X$。这里可测指对任意实数 $a$，满足 $X\\le a$ 的试验结果构成一个事件。概率分布规定 $X$ 落入各个取值集合的概率，分布函数为 $F_X(x)=P(X\\le x)$。",
          "body": [
            "离散变量用**概率质量函数**（PMF）$p_X$ 描述。连续变量若有**概率密度函数**（PDF）$f_X$，则曲线下的总面积为 1，单点概率为 0，密度值可以大于 1。",
            "多个变量的分布称为联合分布。对离散变量 $Y$ 求和可得到 $X$ 的**边缘分布** $p_X(x)=\\sum_y p(x,y)$。若 $p_X(x)>0$，则条件分布 $p(y\\mid x)=p(x,y)/p_X(x)$。对连续变量，将求和换成积分、概率质量换成密度。",
            "离散随机变量 $X,Y$ 独立，当且仅当对全部 $x,y$ 有 $p(x,y)=p_X(x)p_Y(y)$。若固定类别后联合条件分布可以分解为各特征条件分布的乘积，则称这些特征在给定类别时条件独立。"
          ],
          "formula": "$$p_X(x)=P(X=x),\\quad \\sum_x p_X(x)=1;\\qquad P(a<X\\le b)=\\int_a^b f_X(x)\\,dx$$",
          "note": "左式适用于离散分布，右式适用于具有概率密度的连续分布。大写 $X$ 表示随机变量，小写 $x$ 表示一个可能取值。",
          "page": 7
        },
        {
          "title": "期望、方差与标准差",
          "en": "Expectation, Variance and Standard Deviation",
          "definition": "**数学期望**是随机变量按其分布加权的平均值。**方差**是随机变量与其期望之差的平方的期望。方差的非负平方根称为标准差。",
          "body": [
            "期望具有线性性，即 $\\mathbb E[aX+bY]=a\\mathbb E[X]+b\\mathbb E[Y]$。该性质无须假设 $X$ 与 $Y$ 独立。",
            "例如，$X$ 以概率 $p$ 取 1，以概率 $1-p$ 取 0。由 $X^2=X$ 可知 $\\mathbb E[X^2]=\\mathbb E[X]=p$，从而 $\\operatorname{Var}(X)=p(1-p)$。"
          ],
          "formula": "$$\\mu=\\mathbb E[X]=\\sum_x xp_X(x),\\qquad \\sigma^2=\\operatorname{Var}(X)=\\mathbb E[(X-\\mu)^2]=\\mathbb E[X^2]-\\mu^2$$",
          "note": "这里假定二阶矩有限。连续变量的期望为 $\\int_{-\\infty}^{\\infty}x f_X(x)\\,dx$。标准差 $\\sigma$ 与 $X$ 的量纲相同。",
          "page": 8
        },
        {
          "title": "协方差、协方差矩阵与相关系数",
          "en": "Covariance, Covariance Matrix and Correlation Coefficient",
          "definition": "**协方差**衡量两个变量偏离各自均值时的线性关联。随机向量中任意两个分量的协方差组成协方差矩阵。将协方差除以两个标准差的乘积，得到皮尔逊相关系数。",
          "body": [
            "若 $X$ 是列向量，则 $\\Sigma=\\mathbb E[(X-\\mu)(X-\\mu)^\\top]$ 是对称半正定矩阵。主对角线元素是各分量的方差。半正定指任意向量 $v$ 都满足 $v^\\top\\Sigma v\\ge0$。",
            "在二阶矩有限时，独立可推出协方差为零。反向一般不成立。例如，$X$ 在 $-1,0,1$ 上等概率取值，令 $Y=X^2$。则 $\\mathbb E[X]=\\mathbb E[XY]=0$，但已知 $X$ 能完全确定 $Y$。"
          ],
          "formula": "$$\\Sigma_{ij}=\\operatorname{Cov}(X_i,X_j)=\\mathbb E[(X_i-\\mu_i)(X_j-\\mu_j)],\\qquad \\rho_{ij}=\\frac{\\Sigma_{ij}}{\\sqrt{\\Sigma_{ii}\\Sigma_{jj}}}$$",
          "note": "$\\mu_i=\\mathbb E[X_i]$。只有两个方差都为正时相关系数才有定义，取值在 $[-1,1]$ 内。",
          "page": 11
        },
        {
          "title": "贝叶斯公式",
          "en": "Bayes’ Theorem",
          "definition": "贝叶斯公式由条件概率的乘法公式得到，用于根据先验概率和观测数据的条件分布计算后验概率。",
          "body": [
            "**先验概率** $P(H_k)$ 表示观测前对假设的概率判断。固定观测 $D$ 后，$P(D\\mid H_k)$ 作为假设的函数称为**似然**（likelihood）。**后验概率** $P(H_k\\mid D)$ 表示观测后的概率判断。",
            "分母 $P(D)$ 称为证据或边缘似然，它使各假设的后验概率之和为 1。比较不同假设的后验概率大小时，可只比较分子。"
          ],
          "formula": "$$P(H_k\\mid D)=\\frac{P(D\\mid H_k)P(H_k)}{P(D)},\\qquad P(D)=\\sum_jP(D\\mid H_j)P(H_j)$$",
          "note": "假设 $H_j$ 互斥且完备（并集为样本空间），各先验概率为正，观测事件 $D$ 的概率大于 0。分母由全概率公式计算。",
          "page": 15
        },
        {
          "title": "伯努利分布与类型分布",
          "en": "Bernoulli and Categorical Distributions",
          "definition": "**伯努利分布**描述一次二元试验的结果。**类型分布**（也称类别分布）描述一次从 $K$ 个互斥类别中选出一个类别的结果。",
          "body": [
            "若类别用独热向量 $z$ 表示，则第 $k$ 类对应 $z_k=1$、其余分量为 0。此时概率质量可写作 $\\prod_j\\pi_j^{z_j}$，其中 $\\prod$ 表示连乘。",
            "在参数相同且独立的 $N$ 次伯努利试验中，取值为 1 的总次数服从二项分布。若 $N$ 次类型试验相互独立且具有相同的类别概率向量 $\\pi$，则各类别的出现次数组成的向量服从多项分布。"
          ],
          "formula": "$$P(X=x)=p^x(1-p)^{1-x},\\quad x\\in\\{0,1\\};\\qquad P(Y=k)=\\pi_k,\\quad \\sum_{k=1}^K\\pi_k=1$$",
          "note": "$p=P(X=1)$。各类概率 $\\pi_k\\ge 0$。类型分布在 $K=2$ 时可写成伯努利分布。",
          "page": 19
        },
        {
          "title": "一元高斯分布",
          "en": "Univariate Gaussian Distribution",
          "definition": "高斯分布（正态分布）是由均值 $\\mu$ 和方差 $\\sigma^2>0$ 确定的一族连续分布，记为 $X\\sim\\mathcal N(\\mu,\\sigma^2)$。",
          "body": [
            "对 $X$ 标准化，$Z=(X-\\mu)/\\sigma$ 服从标准正态分布。在高斯线性回归中，设 $Y=w^\\top x+b+\\varepsilon$，其中 $\\varepsilon\\mid x\\sim\\mathcal N(0,\\sigma^2)$。$\\varepsilon$ 称为随机误差，$y_i-\\hat y_i$ 是用拟合模型计算的残差。",
            "分布模型与经验分布需要区分。给定样本 $x_1,\\ldots,x_N$，经验分布给每次观测赋予质量 $1/N$。同一个取值出现多次时，它的质量等于出现频率。"
          ],
          "formula": "$$f(x)=\\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$$",
          "note": "$\\exp(t)=e^t$。$\\mu$ 决定对称中心，$\\sigma$ 决定分布的离散程度。$\\mathcal N(0,1)$ 称为标准正态分布。",
          "page": 21
        },
        {
          "title": "多元高斯分布及其边缘分布",
          "en": "Multivariate Gaussian and Marginal Distribution",
          "definition": "若随机向量各分量的任意线性组合都服从一元高斯分布（允许退化为常数），则该向量服从多元高斯分布。均值向量 $\\mu$ 和协方差矩阵 $\\Sigma$ 确定其分布。",
          "body": [
            "边缘化相当于只保留所需分量。选取部分坐标是线性变换，所以边缘分布仍为高斯分布。均值取对应分量，协方差同时保留相应行和列。",
            "对于联合高斯变量，两个分块互不相关时它们相互独立。仅知道每一个分量单独服从高斯分布，不能推出它们联合高斯。"
          ],
          "formula": "$$\\begin{pmatrix}X_1\\\\X_2\\end{pmatrix}\\sim\\mathcal N\\!\\left(\\begin{pmatrix}\\mu_1\\\\\\mu_2\\end{pmatrix},\\begin{pmatrix}\\Sigma_{11}&\\Sigma_{12}\\\\\\Sigma_{21}&\\Sigma_{22}\\end{pmatrix}\\right)\\quad\\Longrightarrow\\quad X_2\\sim\\mathcal N(\\mu_2,\\Sigma_{22})$$",
          "note": "$\\Sigma_{ij}$ 在此处表示分块矩阵，$\\Sigma_{21}=\\Sigma_{12}^\\top$。$X_1,X_2$ 可以各含多个分量。",
          "page": 23
        },
        {
          "title": "多元高斯分布的条件分布",
          "en": "Conditional Gaussian Distribution",
          "definition": "当 $X_1,X_2$ 联合高斯且 $\\Sigma_{11}$ 可逆时，给定 $X_1=x_1$ 后，$X_2$ 的条件分布仍然是高斯分布。",
          "body": [
            "沿用上一节的分块记号，$\\Sigma_{21}$ 是 $X_2$ 与 $X_1$ 的互协方差矩阵。矩阵 $\\Sigma_{21}\\Sigma_{11}^{-1}$ 将观测偏差 $x_1-\\mu_1$ 变换为 $X_2$ 条件均值相对于原均值的修正量。",
            "当 $\\Sigma_{21}=0$ 时，给定 $X_1=x_1$ 不改变 $X_2$ 的分布。这与联合高斯变量不相关时相互独立的结论一致。"
          ],
          "formula": "$$\\begin{aligned}X_2\\mid X_1=x_1&\\sim\\mathcal N(\\mu_{2\\mid1},\\Sigma_{2\\mid1}),\\\\\\mu_{2\\mid1}&=\\mu_2+\\Sigma_{21}\\Sigma_{11}^{-1}(x_1-\\mu_1),\\\\\\Sigma_{2\\mid1}&=\\Sigma_{22}-\\Sigma_{21}\\Sigma_{11}^{-1}\\Sigma_{12}.\\end{aligned}$$",
          "note": "条件协方差与观测值 $x_1$ 无关。例如，设均值为零，$\\Sigma_{11}=4$、$\\Sigma_{22}=9$、$\\Sigma_{12}=\\Sigma_{21}=2$。边缘分布为 $\\mathcal N(0,9)$，给定 $X_1=2$ 后，条件均值为 $2\\times 2/4=1$，条件方差为 $9-2^2/4=8$。",
          "page": 25
        },
        {
          "title": "熵、联合熵与条件熵",
          "en": "Entropy, Joint Entropy and Conditional Entropy",
          "definition": "对离散随机变量，结果 $x$ 的自信息为 $-\\log p(x)$。**熵**是自信息的期望，度量随机变量的不确定性。联合熵是变量组的熵，条件熵是给定另一变量后各条件分布的熵的加权平均。",
          "body": [
            "分布越集中，结果通常越易预测。有限的 $K$ 个取值上，熵的范围是 $[0,\\log K]$。取值完全确定时为 0，均匀分布时取最大值。",
            "例如，两个类别的概率都为 $1/2$ 时，以 2 为底的熵是 1 比特。若给定特征 $X$ 后类别 $Y$ 完全确定，则 $H(Y\\mid X)=0$。决策树用分裂前后类别熵的减少量衡量信息增益。"
          ],
          "formula": "$$\\begin{aligned}H(X)&=-\\sum_x p(x)\\log p(x),\\\\ H(Y\\mid X)&=\\sum_{x:p(x)>0}p(x)H(Y\\mid X=x)=H(X,Y)-H(X).\\end{aligned}$$",
          "note": "约定 $0\\log0=0$。以 2 为底时单位为比特，以 $e$ 为底时单位为纳特。$H(X,Y)$ 由联合分布 $p(x,y)$ 计算。",
          "page": 27
        },
        {
          "title": "交叉熵与 KL 散度",
          "en": "Cross-Entropy and Kullback–Leibler Divergence",
          "definition": "在同一离散取值空间上，**交叉熵** $H(P,Q)$ 是按真实分布 $P$ 对模型 $Q$ 的负对数概率取期望。**KL 散度**（相对熵）是该交叉熵与 $P$ 自身熵的差。",
          "body": [
            "KL 散度非负，且仅当两个分布相同时为零。它通常不满足对称性和三角不等式，因此不构成数学意义上的距离。",
            "固定 $P$ 时，$H(P)$ 为常数，最小化 $H(P,Q)$ 等价于最小化 $D_{\\rm KL}(P\\|Q)$。若标签是第 $k$ 类的独热向量，一个样本的交叉熵为 $-\\log q_k$。"
          ],
          "formula": "$$H(P,Q)=-\\sum_x p(x)\\log q(x),\\qquad D_{\\rm KL}(P\\|Q)=\\sum_xp(x)\\log\\frac{p(x)}{q(x)}=H(P,Q)-H(P)$$",
          "note": "对有限取值空间，若某个 $p(x)>0$ 而 $q(x)=0$，则交叉熵和 KL 散度均为正无穷。$p(x)=0$ 的项贡献为 0。",
          "page": 34
        },
        {
          "title": "似然函数与最大似然估计",
          "en": "Likelihood and Maximum Likelihood Estimation (MLE)",
          "definition": "对于参数为 $\\theta$ 的概率模型，固定已观测数据 $\\mathcal D$，把联合概率质量或联合概率密度视为参数的函数，称为**似然函数** $L(\\theta)$。使其最大的参数值称为最大似然估计。",
          "body": [
            "对数是严格递增函数，取对数保持最大值点不变，并把连乘转换为求和。似然对数据给出概率或密度，对参数则无归一化要求。",
            "对于伯努利样本，设 1 出现 $s$ 次，0 出现 $f$ 次。对数似然为 $s\\log\\theta+f\\log(1-\\theta)$。若 $s,f>0$，令导数 $s/\\theta-f/(1-\\theta)=0$ 即得 $\\hat\\theta=s/(s+f)$。若只有一种结果，则在对应端点取最大值。"
          ],
          "formula": "$$L(\\theta)=\\prod_{i=1}^{N}p(x_i\\mid\\theta),\\qquad \\hat\\theta_{\\rm ML}=\\arg\\max_{\\theta}\\sum_{i=1}^N\\log p(x_i\\mid\\theta)$$",
          "note": "乘积形式假定样本独立同分布（i.i.d.），即联合分布可分解为同一个分布在各样本处的乘积。$\\arg\\max$ 返回使目标最大的参数。",
          "page": 39
        },
        {
          "title": "拉格朗日乘子法与类型分布的估计",
          "en": "Lagrange Multipliers and Categorical MLE",
          "definition": "拉格朗日乘子法通过引入辅助变量，将等式约束和目标函数写入同一个函数。在可微且约束梯度线性独立的条件下，满足约束的局部极值点必须满足拉格朗日驻点条件。",
          "body": [
            "先设所有计数均为正。对 $\\pi_k$ 求偏导得到 $n_k/\\pi_k-\\lambda=0$，即 $\\pi_k=n_k/\\lambda$。代入归一化约束得到 $\\lambda=N$。由于对数似然是凹函数，解为最大值点。",
            "若某些类别未出现，应检查边界。给未出现的类别分配正概率会减少其他类别可分配的总概率，所以最优解给它们的概率为 0。频率公式仍成立。"
          ],
          "formula": "$$\\mathcal L(\\pi,\\lambda)=\\sum_{k=1}^K n_k\\log\\pi_k+\\lambda\\!\\left(1-\\sum_{k=1}^K\\pi_k\\right),\\qquad \\hat\\pi_k=\\frac{n_k}{N}$$",
          "note": "$n_k$ 是第 $k$ 类的出现次数，$N=\\sum_k n_k>0$。$\\lambda$ 是乘子，约束是 $\\sum_k\\pi_k=1$。各类概率还需非负。",
          "page": 49
        },
        {
          "title": "最大后验估计",
          "en": "Maximum A Posteriori Estimation (MAP)",
          "definition": "在给参数指定先验分布后，使后验概率质量或后验密度最大的参数值称为最大后验估计。它是参数后验分布的众数。",
          "body": [
            "若先验在整个候选参数域上为正常数，MAP 与 MLE 的优化目标只相差常数。对于无界参数域，要注意常数密度可能无法归一化。",
            "若 $w\\sim\\mathcal N(0,\\tau^2 I)$，则负对数先验为 $\\|w\\|_2^2/(2\\tau^2)$ 加常数。因此最小化负对数后验相当于在负对数似然上加入 $L_2$ 正则项。"
          ],
          "formula": "$$\\hat\\theta_{\\rm MAP}=\\arg\\max_\\theta \\left[\\log p(\\mathcal D\\mid\\theta)+\\log p(\\theta)\\right]$$",
          "note": "由贝叶斯公式，$p(\\theta\\mid\\mathcal D)=p(\\mathcal D\\mid\\theta)p(\\theta)/p(\\mathcal D)$。分母与 $\\theta$ 无关，故不影响最大化。",
          "page": 55
        },
        {
          "title": "贝叶斯推断与后验预测分布",
          "en": "Bayesian Inference and Posterior Predictive Distribution",
          "definition": "贝叶斯推断以参数的后验分布描述观测数据之后的参数不确定性。后验预测分布是以参数后验为权重，对各参数对应的新观测分布求加权平均。",
          "body": [
            "点估计只选一个参数值用于预测，例如 $p(x_*\\mid\\hat\\theta_{\\rm MAP})$。后验预测保留不同参数值对预测的贡献。一般情形下，它也不等于将参数后验均值代入模型所得的结果。",
            "若目标是估计参数本身，且采用平方误差损失，则使后验期望损失最小的点估计为后验均值。它与后验众数可能不同。"
          ],
          "formula": "$$p(x_*\\mid\\mathcal D)=\\int p(x_*\\mid\\theta)\\,p(\\theta\\mid\\mathcal D)\\,d\\theta$$",
          "note": "$x_*$ 表示新观测。此处假设给定 $\\theta$ 后，新观测与已有样本条件独立。若参数只能取离散值，则将积分换成求和。",
          "page": 65
        },
        {
          "title": "共轭先验与 Beta–伯努利模型",
          "en": "Conjugate Prior and Beta–Bernoulli Model",
          "definition": "给定一个似然模型，若先验与后验属于同一分布族，称该先验为共轭先验。Beta 分布是伯努利分布成功概率 $\\theta$ 的共轭先验。",
          "body": [
            "Beta 密度在 $0<\\theta<1$ 上与 $\\theta^{\\alpha-1}(1-\\theta)^{\\beta-1}$ 成正比。乘以似然 $\\theta^s(1-\\theta)^f$，两个指数分别增加 $s$ 和 $f$，分布形式保持不变。",
            "记 $a=\\alpha+s$、$b=\\beta+f$。若 $a,b>1$，后验众数为 $(a-1)/(a+b-2)$。后验均值为 $a/(a+b)$。伯努利成功概率是 $\\theta$ 的线性函数，因此下一次成功的预测概率恰等于后验均值。"
          ],
          "formula": "$$\\begin{aligned}\\theta\\mid\\mathcal D&\\sim\\operatorname{Beta}(\\alpha+s,\\beta+f),\\\\P(X_*=1\\mid\\mathcal D)&=\\mathbb E[\\theta\\mid\\mathcal D]=\\frac{\\alpha+s}{\\alpha+\\beta+s+f}.\\end{aligned}$$",
          "note": "先验为 $\\operatorname{Beta}(\\alpha,\\beta)$，$\\alpha,\\beta>0$。$s,f$ 分别是独立试验中 1 和 0 的次数。",
          "page": 70
        },
        {
          "title": "狄利克雷分布与类型分布的共轭性",
          "en": "Dirichlet–Categorical Model",
          "definition": "狄利克雷分布是定义在概率向量上的分布，其密度与 $\\prod_k\\pi_k^{\\alpha_k-1}$ 成正比。它是类型分布参数 $\\pi$ 的共轭先验。",
          "body": [
            "独立样本的似然为 $\\prod_k\\pi_k^{n_k}$。乘以先验后，第 $k$ 个指数从 $\\alpha_k-1$ 增加到 $\\alpha_k+n_k-1$，从而得到后验参数。",
            "各 $\\alpha_k=1$ 时，预测概率为 $(n_k+1)/(N+K)$，即加一平滑。若各 $\\alpha_k+n_k>1$，后验众数的第 $k$ 个分量为 $(\\alpha_k+n_k-1)/(\\sum_j\\alpha_j+N-K)$。"
          ],
          "formula": "$$\\pi\\mid\\mathcal D\\sim\\operatorname{Dir}(\\alpha_1+n_1,\\ldots,\\alpha_K+n_K),\\qquad P(Y_*=k\\mid\\mathcal D)=\\frac{\\alpha_k+n_k}{\\sum_j\\alpha_j+N}$$",
          "note": "$\\pi_k\\ge0$ 且 $\\sum_k\\pi_k=1$。$\\alpha_k>0$ 是先验参数，$n_k$ 为第 $k$ 类计数，$N=\\sum_k n_k$。",
          "page": 82
        },
        {
          "title": "已知方差时高斯均值的贝叶斯估计",
          "en": "Gaussian–Gaussian Model",
          "definition": "若观测独立同分布于 $\\mathcal N(\\mu,\\sigma^2)$，且 $\\sigma^2$ 已知，则均值参数 $\\mu$ 的高斯先验与似然共轭。后验均值是先验均值与样本均值按精度加权的平均。",
          "body": [
            "似然和先验的对数都是关于 $\\mu$ 的二次函数。相加后配方可得后验的精度为两项精度之和。样本数增加时，样本均值在后验均值中的权重增大。",
            "新观测的后验预测分布为 $\\mathcal N(m_N,\\sigma^2+v_N)$。其中 $\\sigma^2$ 是观测噪声的方差，$v_N$ 来自对未知均值的估计不确定性。"
          ],
          "formula": "$$v_N=\\left(\\frac1{v_0}+\\frac N{\\sigma^2}\\right)^{-1},\\qquad m_N=v_N\\left(\\frac{m_0}{v_0}+\\frac{N\\bar x}{\\sigma^2}\\right),\\qquad \\mu\\mid\\mathcal D\\sim\\mathcal N(m_N,v_N)$$",
          "note": "先验为 $\\mathcal N(m_0,v_0)$，$\\bar x=\\frac1N\\sum_i x_i$。方差的倒数称为精度。这里 $v_0,\\sigma^2$ 均大于 0。",
          "page": 90
        }
      ],
      "example": {
        "title": "设 $X_1,\\ldots,X_4$ 独立同分布于 $\\mathrm{Bernoulli}(\\theta)$，观测值为 $(1,1,0,1)$。给定先验 $\\theta\\sim\\mathrm{Beta}(2,2)$，求最大似然估计、最大后验估计及下一次取 1 的预测概率。",
        "steps": [
          "统计 $s=3$、$f=1$。似然为 $\\theta^3(1-\\theta)$。令对数似然的导数 $3/\\theta-1/(1-\\theta)$ 为 0，得 $\\hat\\theta_{\\rm ML}=3/4$。",
          "先验密度与 $\\theta(1-\\theta)$ 成正比。乘以似然得到后验密度正比于 $\\theta^4(1-\\theta)^2$，所以后验分布为 $\\operatorname{Beta}(5,3)$。",
          "后验的两个参数均大于 1，众数在区间内部。$\\hat\\theta_{\\rm MAP}=(5-1)/(5+3-2)=2/3$。也可直接令 $4/\\theta-2/(1-\\theta)=0$ 验证。",
          "按后验分布对条件成功概率 $\\theta$ 求期望，可得 $P(X_5=1\\mid\\mathcal D)=5/(5+3)=5/8$。三种结果分别对应样本频率、后验众数和后验均值。"
        ]
      },
      "pitfalls": [
        "概率密度可以大于 1。只有对区间积分才能得到该区间的概率。",
        "最大似然估计和最大后验估计都是点估计。后验预测要对参数的整个后验分布求和或积分。",
        "使用 Beta 分布的内部众数公式前，先检查两个形状参数是否都大于 1。"
      ],
      "check": {
        "type": "计算",
        "q": "三类样本的计数为 $(2,1,0)$，参数先验为 $\\operatorname{Dir}(1,1,1)$。第三类概率的最大似然估计和下一次观测属于第三类的后验预测概率分别是多少？",
        "a": "最大似然估计为 $0/3=0$。后验分布为 $\\operatorname{Dir}(3,2,1)$，所以第三类的后验预测概率为 $1/(3+2+1)=1/6$。"
      },
      "title": "统计推断方法",
      "stage": 0
    },
    {
      "id": 3,
      "lead": "生成式分类模型（Generative Classifier）通过建立特征与类别的联合分布，推断给定特征时各类别的后验概率。朴素贝叶斯与高斯判别分析的主要区别在于对类条件分布所作的假设。",
      "tags": [
        "生成模型",
        "朴素贝叶斯",
        "高斯判别分析",
        "贝叶斯决策"
      ],
      "sections": [
        {
          "title": "生成模型与联合分布",
          "en": "Generative Model and Joint Distribution",
          "definition": "分类中的生成模型用联合分布 $p(x,y)$ 描述特征向量 $x$ 与类别标签 $y$ 同时出现的规律。",
          "body": [
            "设 $x=(x_1,\\ldots,x_D)^\\top$，$y\\in\\{1,\\ldots,C\\}$。**类别先验概率** $\\alpha_c=P(y=c)$ 是观测特征前类别为 $c$ 的概率，满足 $\\alpha_c\\ge0$ 且 $\\sum_{c=1}^C\\alpha_c=1$。",
            "**类条件分布** $p(x\\mid y=c)$ 描述第 $c$ 类内部特征的分布。按概率乘法公式，可把联合分布分解为先验与类条件分布的乘积。按此顺序抽取类别、再抽取特征，就能生成带标签的样本。"
          ],
          "formula": "$$p(x,y=c)=\\alpha_c\\,p(x\\mid y=c)$$",
          "note": "离散特征的 $p$ 表示概率质量，连续特征的 $p$ 表示概率密度。连续情形下，某一点的密度值不能当作该点的概率。",
          "page": 4
        },
        {
          "title": "类别后验概率",
          "en": "Posterior Class Probability",
          "definition": "类别后验概率 $P(y=c\\mid x)$ 是已观测到特征向量 $x$ 后，样本属于第 $c$ 类的条件概率。",
          "body": [
            "对每个类别计算联合分布值 $s_c=\\alpha_c p(x\\mid y=c)$。把所有类别的 $s_c$ 相加，即按全概率公式得到输入的边缘分布值 $p(x)$。",
            "当 $p(x)>0$ 时，用 $s_c$ 除以 $p(x)$，得到归一化的后验概率。归一化后各项非负且总和为 1。"
          ],
          "formula": "$$P(y=c\\mid x)=\\frac{\\alpha_c p(x\\mid y=c)}{\\sum_{j=1}^C\\alpha_j p(x\\mid y=j)}$$",
          "note": "比较不同类别的后验概率大小时，分母相同，可以省略。计算具体的后验概率时必须保留分母。",
          "page": 6
        },
        {
          "title": "朴素贝叶斯与类条件独立",
          "en": "Naive Bayes and Conditional Independence",
          "definition": "朴素贝叶斯是一类生成式分类模型，其基本假设是给定类别标签后，各个特征随机变量相互独立。",
          "body": [
            "**类条件独立**要求在每个概率为正的类别内，全部特征的联合分布都等于各个特征分布的乘积。该条件不要求忽略类别后各特征仍然独立。",
            "若第 $d$ 个离散特征有 $K_d$ 个可能取值，直接为每个类别建立联合概率表需要 $\\prod_d K_d-1$ 个自由参数。分解后只需 $\\sum_d(K_d-1)$ 个，因为每张概率表的最后一项都由归一化约束确定。"
          ],
          "formula": "$$p(x\\mid y=c)=\\prod_{d=1}^D p(x_d\\mid y=c)$$",
          "note": "$D$ 是特征维数。上式只分解单一样本内部各特征的分布，训练样本之间的独立性需要另作假设。",
          "page": 6
        },
        {
          "title": "离散特征的最大似然估计",
          "en": "Maximum Likelihood Estimation for Discrete Features",
          "definition": "离散朴素贝叶斯用有限个取值的概率表描述各特征的类条件分布。最大似然估计选择使带标签训练集的联合似然最大的参数。",
          "body": [
            "对于二值特征，**伯努利模型**用参数 $\\beta_{dc}=P(x_d=1\\mid y=c)$ 表示取值 1 的概率，取值 0 的概率为 $1-\\beta_{dc}$。对于有 $K_d$ 个可能值的特征，**类型分布**用 $K_d$ 个总和为 1 的概率 $\\beta_{kdc}$ 表示各值的概率。",
            "设 $N$ 个带标签样本独立同分布，$N_c$ 是第 $c$ 类的样本数，$N_{kdc}$ 是其中第 $d$ 个特征取值为 $k$ 的样本数。对数似然中对应的项为 $N_{kdc}\\log\\beta_{kdc}$。在各组概率和为 1 的约束下极大化，得到各自的相对频率。"
          ],
          "formula": "$$\\widehat\\alpha_c=\\frac{N_c}{N},\\qquad\\widehat\\beta_{kdc}=\\frac{N_{kdc}}{N_c}$$",
          "note": "条件概率的分母是 $N_c$，要求 $N_c>0$。若 $N_{kdc}=0$，包含该取值的输入在该类中的似然会降为零，这称为零频问题。",
          "page": 9
        },
        {
          "title": "高斯朴素贝叶斯",
          "en": "Gaussian Naive Bayes",
          "definition": "高斯朴素贝叶斯假定给定类别后，各连续特征相互独立，且每个特征服从一维高斯分布。",
          "body": [
            "在第 $c$ 类中，特征 $x_d$ 的条件均值为 $\\mu_{dc}$，条件方差为 $\\sigma_{dc}^2$。将 $D$ 个一维高斯密度相乘，得到协方差矩阵为对角矩阵的多元高斯密度。",
            "若类内方差为正，最大似然估计用该类的特征均值估计 $\\mu_{dc}$，用对该均值的平方离差之和除以 $N_c$ 估计 $\\sigma_{dc}^2$。"
          ],
          "formula": "$$p(x\\mid y=c)=\\prod_{d=1}^D\\mathcal N(x_d;\\mu_{dc},\\sigma_{dc}^2)$$",
          "note": "各类可以具有不同的对角协方差矩阵。若样本方差为零，不能直接代入要求方差为正的高斯密度公式。",
          "page": 23
        },
        {
          "title": "贝叶斯决策与条件风险",
          "en": "Bayes Decision Rule and Conditional Risk",
          "definition": "条件风险是给定输入时，采取某一决策所产生损失的条件期望。贝叶斯决策规则选择使条件风险最小的决策。",
          "body": [
            "设真实类别为 $j$，预测成 $c$ 的损失为 $\\ell(c,j)$，则条件风险为 $R(c\\mid x)=\\sum_j\\ell(c,j)P(y=j\\mid x)$。在 **0–1 损失**下，预测正确时损失为 0，其余情形均为 1。",
            "此时 $R(c\\mid x)=1-P(y=c\\mid x)$，所以最小化条件风险等价于选择后验概率最大的类别。代入朴素贝叶斯分解并取对数，可将乘积转换为和。"
          ],
          "formula": "$$\\hat c=\\arg\\max_c\\left[\\log\\alpha_c+\\sum_{d=1}^D\\log p(x_d\\mid y=c)\\right]$$",
          "note": "上式给出 0–1 损失下朴素贝叶斯的分类规则。若不同误分类的代价不同，应直接比较各决策的条件风险。",
          "page": 30
        },
        {
          "title": "狄利克雷先验与后验预测",
          "en": "Dirichlet Prior and Posterior Prediction",
          "definition": "狄利克雷分布是定义在概率向量上的分布。它与类型分布共轭，即观测类别计数后，概率向量的后验仍为狄利克雷分布。",
          "body": [
            "固定类别 $c$ 和特征 $d$。记 $K=K_d$，$n_k=N_{kdc}$。对这组概率赋予先验 $\\operatorname{Dir}(a_1,\\ldots,a_K)$，其中 $a_k>0$。似然中各概率的指数为相应计数，因此后验参数更新为 $a_k+n_k$。",
            "对概率向量的后验分布积分，得到下一次观测的**后验预测概率**，它等于该分量的后验均值。所有 $a_k=1$ 时便得到**加一平滑**，每种可能取值的计数都加 1。"
          ],
          "formula": "$$P(x_d=k\\mid y=c,\\mathcal D)=\\frac{n_k+a_k}{N_c+\\sum_{j=1}^K a_j}$$",
          "note": "$\\mathcal D$ 为训练集。加一平滑的分母是 $N_c+K$，其中 $K$ 包括允许但未观测到的取值。估计类别先验时也可对 $C$ 个类别的计数作同样处理。",
          "page": 41
        },
        {
          "title": "参数的最大后验估计",
          "en": "Maximum A Posteriori Estimation (MAP)",
          "definition": "最大后验估计选择使参数后验密度最大的参数值，即后验分布的众数。",
          "body": [
            "沿用上一节的记号，令 $u_k=n_k+a_k$，$U=\\sum_j u_j$。狄利克雷后验密度与 $\\prod_k\\beta_k^{u_k-1}$ 成正比，其中 $\\beta_k$ 为第 $k$ 个取值的条件概率。",
            "若所有 $u_k>1$，众数位于概率单纯形的内部，即所有分量均为正且和为 1。在这一约束下极大化对数密度，得到下式。后验均值则为 $u_k/U$。"
          ],
          "formula": "$$\\widehat\\beta_{k,\\mathrm{MAP}}=\\frac{u_k-1}{U-K}$$",
          "note": "若先验均匀且 $N_c>0$，MAP 与最大似然估计相同，即使有些计数为零也可在边界取到解。一般情形若有 $u_k\\le1$，须单独考察边界。",
          "page": 57
        },
        {
          "title": "高斯判别分析",
          "en": "Gaussian Discriminant Analysis (GDA)",
          "definition": "高斯判别分析以多元高斯分布描述每个类别的类条件分布，再依据类别先验和贝叶斯公式进行分类。",
          "body": [
            "第 $c$ 类具有均值向量 $\\mu_c\\in\\mathbb R^D$ 和协方差矩阵 $\\Sigma_c\\in\\mathbb R^{D\\times D}$。对角元是各维方差，非对角元是不同特征之间的协方差。允许非零的非对角元，就可以表示类内特征的线性相关性。",
            "在各类中分别做最大似然估计，均值估计为 $\\widehat\\mu_c=\\frac1{N_c}\\sum_{n:y_n=c}x_n$。令 $r_n=x_n-\\widehat\\mu_{y_n}$，则协方差估计为 $\\widehat\\Sigma_c=\\frac1{N_c}\\sum_{n:y_n=c}r_nr_n^\\top$，这里假设类内散布矩阵正定。"
          ],
          "formula": "$$p(x\\mid y=c)=\\mathcal N(x;\\mu_c,\\Sigma_c)$$",
          "note": "使用非退化高斯密度要求 $\\Sigma_c$ 对称正定。若 $N_c\\le D$，去均值后的样本至多张成 $N_c-1$ 维空间，此时样本协方差矩阵不可逆。",
          "page": 61
        },
        {
          "title": "线性判别分析与共享协方差",
          "en": "Linear Discriminant Analysis (LDA)",
          "definition": "在线性判别分析的高斯生成模型中，各类别的均值可以不同，但共享同一正定协方差矩阵 $\\Sigma$。",
          "body": [
            "规定 $\\Sigma_c=\\Sigma$ 后，所有样本共同估计这一矩阵。先按类别计算均值，再将每个样本相对本类均值的离差外积求和。最大似然估计的分母是总样本数 $N$。",
            "展开对数联合密度，所有类别都包含相同的二次项 $-\\frac12x^\\top\\Sigma^{-1}x$。去掉与类别无关的项，得到判别函数 $g_c(x)=\\mu_c^\\top\\Sigma^{-1}x-\\frac12\\mu_c^\\top\\Sigma^{-1}\\mu_c+\\log\\alpha_c$。任意两类的得分差是输入的仿射函数。"
          ],
          "formula": "$$\\widehat\\Sigma=\\frac1N\\sum_{n=1}^N(x_n-\\widehat\\mu_{y_n})(x_n-\\widehat\\mu_{y_n})^\\top$$",
          "note": "共享协方差约束各类的协方差相同，对角协方差约束同一类内的不同特征不相关。这两个约束可以分别成立，也可以同时成立。",
          "page": 83
        },
        {
          "title": "二次判别分析",
          "en": "Quadratic Discriminant Analysis (QDA)",
          "definition": "二次判别分析允许各类具有各自的正定协方差矩阵，并通过比较各类的高斯对数联合密度进行分类。",
          "body": [
            "**判别函数**是用于比较各类别的实值函数。在 0–1 损失下，可用去掉公共常数后的对数联合密度作为判别函数，取函数值最大的类别。",
            "对于两个类别，令 $g_1(x)=g_2(x)$ 得到决策边界方程。若 $\\Sigma_1^{-1}\\ne\\Sigma_2^{-1}$，相减后仍然存在关于 $x$ 的二次项，因此边界方程一般是二次方程。"
          ],
          "formula": "$$g_c(x)=\\log\\alpha_c-\\tfrac12\\log|\\Sigma_c|-\\tfrac12(x-\\mu_c)^\\top\\Sigma_c^{-1}(x-\\mu_c)$$",
          "note": "$|\\Sigma_c|$ 是行列式。最后一项中的二次型为样本到类中心的马氏距离平方。协方差不同时，行列式项也会影响分类。",
          "page": 86
        }
      ],
      "example": {
        "title": "二分类线性判别分析。第 1 类的一维观测为 $0,2$，第 2 类为 $4,6$。用最大似然估计类别先验、均值和共享方差，并在 0–1 损失下求决策边界以及 $x=2.5$ 的后验概率和预测类别。",
        "steps": [
          "两类各有 2 个观测，故 $\\widehat\\alpha_1=\\widehat\\alpha_2=1/2$，$\\widehat\\mu_1=1$，$\\widehat\\mu_2=5$。",
          "类内离差依次为 $-1,1,-1,1$。共享方差为 $\\widehat\\sigma^2=(1+1+1+1)/4=1$。",
          "先验和方差相同，后验对数比为 $\\log[P(y=1\\mid x)/P(y=2\\mid x)]=[(x-5)^2-(x-1)^2]/2=12-4x$。",
          "令后验对数比等于零，得到边界 $x=3$。当 $x=2.5$ 时，对数比为 2。",
          "由两类概率之和为 1，得到 $P(y=1\\mid x)=1/(1+e^{-2})\\approx0.881$，$P(y=2\\mid x)\\approx0.119$，故预测为第 1 类。"
        ]
      },
      "pitfalls": [
        "朴素贝叶斯要求给定类别后全部特征相互独立。仅有两两独立，一般不足以推出联合分解。",
        "类别后验 $P(y=c\\mid x)$ 用于选择类别，参数后验 $p(\\theta\\mid\\mathcal D)$ 用于推断模型参数。二者的随机变量不同。",
        "共享方差的最大似然估计除以 $N$。在各类独立高斯样本、共享协方差且类均值未知时，合并类内离差得到的无偏估计除以 $N-C$。"
      ],
      "check": {
        "type": "填空",
        "q": "某离散特征有 3 个可能取值，在第 $c$ 类中出现次数依次为 $4,2,0$。对该类条件概率向量采用 $\\operatorname{Dir}(1,1,1)$ 先验。第 3 个取值的最大似然估计、最大后验估计和后验预测概率依次为多少？",
        "a": "依次为 $0,0,1/9$。均匀先验不改变似然的极大点，众数在边界。后验为 $\\operatorname{Dir}(5,3,1)$，第 3 个分量的均值为 $1/(5+3+1)=1/9$。"
      },
      "title": "生成模型",
      "stage": 1
    },
    {
      "id": 4,
      "lead": "逻辑回归（Logistic Regression）是一种判别式分类模型。二分类时，模型假定正类后验概率的对数几率是输入特征的仿射函数。多分类时，模型用 Softmax 函数将各类的线性得分转换为概率。",
      "tags": [
        "判别模型",
        "逻辑回归",
        "交叉熵",
        "贝叶斯逻辑回归"
      ],
      "sections": [
        {
          "title": "判别模型",
          "en": "Discriminative Model",
          "definition": "判别模型直接描述由输入到输出的预测关系。本课讨论的概率判别模型直接对给定输入 $x$ 时输出 $y$ 的条件分布 $p(y\\mid x;\\theta)$ 建模。",
          "body": [
            "对于分类，$y$ 取有限个类别。模型需要对每个给定的 $x$ 指定一组非负且和为 1 的类别概率。在 0–1 损失下，选择后验概率最大的类别可以使条件风险最小。",
            "生成式分类通过 $p(x\\mid y)P(y)$ 推出类别后验。概率判别模型可以直接指定类别后验的函数形式，训练时只需估计其中的参数 $\\theta$，无须先估计输入的边缘分布。"
          ],
          "formula": "$$\\hat y=\\arg\\max_{c\\in\\{1,\\ldots,C\\}}P(y=c\\mid x;\\theta)$$",
          "note": "$C$ 为类别数。最优类别不唯一时需约定平局处理规则。若误分类代价不同，应依据损失矩阵计算条件风险。",
          "page": 3
        },
        {
          "title": "感知器",
          "en": "Perceptron",
          "definition": "感知器是一种线性二分类器。它对输入特征做加权求和，加上偏置后，通过阶跃函数输出类别标签。",
          "body": [
            "设 $x,w\\in\\mathbb R^D$，$w$ 为权重，$b$ 为偏置，定义**线性得分** $a=w^\\top x+b$。当 $w\\ne 0$ 时，$w^\\top x+b=0$ 确定一个超平面，法向量为 $w$。",
            "取 $y\\in\\{0,1\\}$，学习率 $\\eta>0$。对一个样本先求 $\\hat y$，再同时更新 $w\\leftarrow w+\\eta(y-\\hat y)x$ 和 $b\\leftarrow b+\\eta(y-\\hat y)$。预测正确时参数不变。"
          ],
          "formula": "$$\\hat y=H(w^\\top x+b),\\qquad H(a)=\\begin{cases}1,&a>0,\\\\0,&a\\le0.\\end{cases}$$",
          "note": "若存在一个超平面使两类训练样本严格位于其两侧，称训练集线性可分。对有限的线性可分训练集，感知器学习算法在有限次误分类更新后收敛。",
          "page": 5
        },
        {
          "title": "二项逻辑回归与 Sigmoid 函数",
          "en": "Binary Logistic Regression and Sigmoid Function",
          "definition": "二项逻辑回归假定二值标签 $y\\in\\{0,1\\}$ 在给定输入 $x$ 时服从伯努利分布，且正类概率的对数几率等于 $w^\\top x+b$。",
          "body": [
            "设 $p=P(y=1\\mid x)$。正类与负类的概率之比 $p/(1-p)$ 称为**几率**，其自然对数称为**对数几率**（logit）。由 $\\log[p/(1-p)]=w^\\top x+b$ 解出 $p$，得到 Sigmoid 函数。",
            "Sigmoid 严格递增，输出在 $(0,1)$ 内，且 $\\sigma(0)=1/2$。若以 $1/2$ 为分类阈值，则两类后验概率相等的位置满足 $w^\\top x+b=0$。"
          ],
          "formula": "$$P(y=1\\mid x)=\\sigma(w^\\top x+b),\\qquad\\sigma(a)=\\frac{1}{1+e^{-a}}$$",
          "note": "$w_d$ 表示在其余特征固定时，第 $d$ 维特征每增加 1 个单位，对数几率增加的量。此时几率乘以 $e^{w_d}$，概率本身的增量取决于原概率。",
          "page": 13
        },
        {
          "title": "条件似然与二元交叉熵",
          "en": "Conditional Likelihood and Binary Cross-Entropy",
          "definition": "条件似然是固定观测输入和标签后，将标签的条件概率视为参数的函数。二元交叉熵以两个类别的真实概率为权重，对相应预测概率的负对数求加权平均。",
          "body": [
            "记 $p_n=\\sigma(w^\\top x_n+b)$。在给定输入和参数后各标签条件独立时，训练集的条件似然为 $L(w,b)=\\prod_{n=1}^N p_n^{y_n}(1-p_n)^{1-y_n}$。每个因子恰好是模型赋予真实类别的概率。",
            "取负对数并除以样本数 $N$，得到平均二元交叉熵。对数严格递增，取负号反转大小关系，因此最大化条件似然与最小化这一损失等价。"
          ],
          "formula": "$$J(w,b)=-\\frac1N\\sum_{n=1}^N\\left[y_n\\log p_n+(1-y_n)\\log(1-p_n)\\right]$$",
          "note": "当 $y_n=1$ 时，单样本损失为 $-\\log p_n$。当 $y_n=0$ 时，损失为 $-\\log(1-p_n)$。下文对数均为自然对数。",
          "page": 16
        },
        {
          "title": "交叉熵梯度与梯度下降",
          "en": "Cross-Entropy Gradient and Gradient Descent",
          "definition": "梯度下降是一阶优化方法，每次沿当前目标函数的负梯度方向更新参数。学习率决定每次更新时梯度的缩放系数。",
          "body": [
            "令 $a_n=w^\\top x_n+b$。利用 $\\sigma'(a_n)=p_n(1-p_n)$ 及链式法则，单样本交叉熵对 $a_n$ 的导数为 $p_n-y_n$。再乘以 $\\partial a_n/\\partial w=x_n$ 或 $\\partial a_n/\\partial b=1$，得到对应参数的梯度。",
            "每次更新使用全部样本称为**批量梯度下降**，使用随机抽取的单个样本称为**随机梯度下降**，使用随机抽取的一组样本称为**小批量梯度下降**。后两者用所取样本上的平均梯度估计全体样本的平均梯度。"
          ],
          "formula": "$$\\nabla_w J=\\frac1N\\sum_{n=1}^N(p_n-y_n)x_n,\\qquad\\frac{\\partial J}{\\partial b}=\\frac1N\\sum_{n=1}^N(p_n-y_n)$$",
          "note": "若学习率为 $\\eta$，则同时更新 $w\\leftarrow w-\\eta\\nabla_wJ$、$b\\leftarrow b-\\eta\\,\\partial J/\\partial b$。若使用损失总和，梯度需乘以 $N$。",
          "page": 30
        },
        {
          "title": "海森矩阵与牛顿法",
          "en": "Hessian Matrix and Newton's Method",
          "definition": "海森矩阵是标量函数对各参数的二阶偏导数组成的矩阵。牛顿法利用梯度和海森矩阵，求解目标函数的局部二次近似的驻点。",
          "body": [
            "把偏置并入参数，记 $\\tilde x_n=(1,x_n^\\top)^\\top$、$\\theta=(b,w^\\top)^\\top$。增广设计矩阵 $\\tilde X$ 的第 $n$ 行为 $\\tilde x_n^\\top$。记 $R$ 为第 $n$ 个对角元等于 $p_n(1-p_n)$ 的对角矩阵。",
            "交叉熵的海森矩阵为半正定矩阵，因为对任意向量 $v$，有 $v^\\top Hv=\\sum_n p_n(1-p_n)(\\tilde x_n^\\top v)^2/N\\ge0$。因此损失为凸函数，任何有限驻点都是全局最小点。"
          ],
          "formula": "$$H=\\frac1N\\tilde X^\\top R\\tilde X,\\qquad\\theta_{t+1}=\\theta_t-H(\\theta_t)^{-1}\\nabla J(\\theta_t)$$",
          "note": "上式的牛顿更新要求海森矩阵可逆。线性可分时，增大分类正确的权重与偏置的整体尺度可使交叉熵趋近零，未正则化模型通常没有有限的最大似然解。",
          "page": 35
        },
        {
          "title": "最大后验估计与二范数正则化",
          "en": "MAP Estimation and L2 Regularization",
          "definition": "逻辑回归的最大后验估计选择条件似然与参数先验密度之积最大的参数。零均值各向同性高斯先验对应于平方二范数惩罚。",
          "body": [
            "沿用增广参数 $\\theta=(b,w^\\top)^\\top$。设 $\\theta\\sim\\mathcal N(0,\\gamma^{-1}I)$，其中 $\\gamma>0$ 为先验精度，即每个参数先验方差的倒数。取负对数后，先验贡献 $\\gamma\\|\\theta\\|_2^2/2$ 与常数项。",
            "将负对数后验整体除以 $N$，其数据项变为平均交叉熵 $J$，正则化系数为 $\\lambda=\\gamma/N$。新目标的梯度为 $\\nabla J+\\lambda\\theta$。"
          ],
          "formula": "$$J_{\\mathrm{MAP}}(\\theta)=J(\\theta)+\\frac{\\gamma}{2N}\\|\\theta\\|_2^2$$",
          "note": "这里先验包含偏置。若只对 $w$ 施加高斯先验，则惩罚项只包含 $\\|w\\|_2^2$。不同特征的量纲会改变惩罚的相对作用，标准化时应使用训练集统计量。",
          "page": 41
        },
        {
          "title": "多项逻辑回归与 Softmax 函数",
          "en": "Multinomial Logistic Regression and Softmax",
          "definition": "多项逻辑回归为每个互斥类别指定一个线性得分，再用 Softmax 函数把得分向量转换为类型分布的概率向量。",
          "body": [
            "设共有 $C$ 类，第 $c$ 类的得分为 $a_c=w_c^\\top x+b_c$。将各个 $w_c^\\top$ 按行组成 $W\\in\\mathbb R^{C\\times D}$，即可写成 $a=Wx+b$。预测类别取概率最大者，也等价于取得分最大者。",
            "若 $C=2$，则 $p_1=e^{a_1}/(e^{a_1}+e^{a_2})=\\sigma(a_1-a_2)$。因此二分类时两个得分之差就是正类的对数几率。"
          ],
          "formula": "$$p_c=P(y=c\\mid x)=\\frac{\\exp(a_c)}{\\sum_{j=1}^C\\exp(a_j)}$$",
          "note": "给所有得分加上同一个常数，概率保持不变。计算时常先从每个得分中减去最大得分，以避免指数运算溢出。",
          "page": 47
        },
        {
          "title": "独热编码与多类交叉熵",
          "en": "One-Hot Encoding and Categorical Cross-Entropy",
          "definition": "独热编码将类别 $y_n$ 表示成 $C$ 维向量 $t_n$，仅真实类别对应的分量为 1，其余为 0。多类交叉熵以标签向量的各分量为权重，对相应预测概率的负对数求加权平均。",
          "body": [
            "记 $p_{nc}$ 为样本 $n$ 属于类别 $c$ 的预测概率。由于 $t_{nc}=\\mathbf1\\{y_n=c\\}$，单样本损失 $-\\sum_c t_{nc}\\log p_{nc}$ 等于 $-\\log p_{n,y_n}$。",
            "把损失改写为 $\\log\\sum_j e^{a_{nj}}-a_{n,y_n}$，对各得分求导得到 $p_{nc}-t_{nc}$。再乘输入向量，得到第 $c$ 类对应的权重梯度。"
          ],
          "formula": "$$J=-\\frac1N\\sum_{n=1}^N\\sum_{c=1}^C t_{nc}\\log p_{nc},\\qquad \\nabla_{w_c}J=\\frac1N\\sum_n(p_{nc}-t_{nc})x_n$$",
          "note": "对单个样本，Softmax 输出与交叉熵损失组合时，损失对各类得分的梯度为预测概率向量减去标签向量。计算平均损失时，每个样本的贡献还要除以 $N$。",
          "page": 48
        },
        {
          "title": "贝叶斯逻辑回归",
          "en": "Bayesian Logistic Regression",
          "definition": "贝叶斯逻辑回归将模型参数视为随机变量，依据训练数据更新参数的后验分布，并对参数后验下的类别概率取期望。",
          "body": [
            "设参数先验为 $p(\\theta)$，训练集为 $\\mathcal D$。由贝叶斯公式，$p(\\theta\\mid\\mathcal D)\\propto L(\\theta)p(\\theta)$。最大后验估计只保留一个众数，贝叶斯预测则考虑整个后验分布。",
            "在二分类中，给定参数和新输入 $x_*$，正类概率为 $\\sigma(\\theta^\\top\\tilde x_*)$。对所有可能的 $\\theta$ 按后验密度加权积分，可将参数估计的不确定性计入预测。"
          ],
          "formula": "$$P(y_*=1\\mid x_*,\\mathcal D)=\\int\\sigma(\\theta^\\top\\tilde x_*)p(\\theta\\mid\\mathcal D)\\,d\\theta$$",
          "note": "Sigmoid 是非线性函数，通常不能把参数的后验均值直接代入 Sigmoid 来代替上述积分。",
          "page": 72
        },
        {
          "title": "拉普拉斯近似",
          "en": "Laplace Approximation",
          "definition": "拉普拉斯近似在后验众数处对对数后验作二阶泰勒展开，用所得二次函数对应的高斯分布近似参数后验。",
          "body": [
            "高斯先验与逻辑回归的伯努利似然不共轭，参数后验一般没有可直接使用的封闭形式。记 $E(\\theta)=-\\log L(\\theta)-\\log p(\\theta)$，其极小点是 $\\hat\\theta_{\\mathrm{MAP}}$。",
            "在该点一阶导数为零。若 $H_E=\\nabla^2E(\\hat\\theta_{\\mathrm{MAP}})$ 正定，二阶展开中的二次项决定了近似高斯分布的精度矩阵。精度矩阵的逆即协方差矩阵。"
          ],
          "formula": "$$p(\\theta\\mid\\mathcal D)\\approx\\mathcal N(\\theta;\\hat\\theta_{\\mathrm{MAP}},H_E^{-1})$$",
          "note": "这里使用负对数后验总量的海森矩阵。得到高斯近似后，仍可通过采样参数、计算正类概率并取平均来近似后验预测积分。",
          "page": 74
        }
      ],
      "example": {
        "title": "二项逻辑回归有两个样本 $(x_1,y_1)=(1,0)$、$(x_2,y_2)=(3,1)$。取 $w=b=0$，学习率 $\\eta=0.4$。以平均二元交叉熵为目标，不加正则项，求一次批量梯度下降后的参数及损失。",
        "steps": [
          "初始线性得分均为 0，故 $p_1=p_2=1/2$。初始平均损失为 $\\log 2\\approx0.6931$。",
          "权重梯度为 $[(0.5-0)\\times1+(0.5-1)\\times3]/2=-0.5$。",
          "偏置梯度为 $[(0.5-0)+(0.5-1)]/2=0$。",
          "同步更新得到 $w'=0-0.4(-0.5)=0.2$，$b'=0$。两个样本的新得分为 0.2 和 0.6。",
          "更新后的平均损失为 $[\\log(1+e^{0.2})+\\log(1+e^{-0.6})]/2\\approx0.6178$，低于初始值。"
        ]
      },
      "pitfalls": [
        "二项逻辑回归假设对数几率与特征呈线性关系。正类概率由 Sigmoid 给出，通常随输入非线性变化。",
        "交叉熵的梯度为预测值减真实值，再乘输入。对数似然的梯度符号相反，且要区分样本总和与样本平均。",
        "凸性保证任何已达到的局部最小值都是全局最小值，但不保证极小值能在有限参数处达到。"
      ],
      "check": {
        "type": "填空",
        "q": "某二项逻辑回归模型的参数后验分布由两个离散点近似，每个点的概率为 $1/2$。对同一输入，两个参数点分别给出线性得分 $0$ 和 $\\log 9$。贝叶斯预测的正类概率是多少？",
        "a": "两个参数点的概率分别为 $\\sigma(0)=0.5$、$\\sigma(\\log9)=0.9$，后验平均为 $(0.5+0.9)/2=0.7$。若先平均得分再取 Sigmoid 会得到 $0.75$，不符合后验预测的定义。"
      },
      "title": "Logistic 回归",
      "stage": 1
    },
    {
      "id": 5,
      "lead": "线性回归（Linear Regression）用特征的线性组合与截距表示连续因变量的条件均值。本讲以高斯线性模型为基础，推导最小二乘估计、正则化估计与贝叶斯后验预测。",
      "tags": [
        "最小二乘法",
        "岭回归",
        "Lasso 回归",
        "贝叶斯线性回归"
      ],
      "sections": [
        {
          "title": "线性回归模型",
          "en": "Linear Regression Model",
          "definition": "线性回归模型假定给定特征向量 $x$ 后，实值响应变量 $y$ 的条件均值为 $w^\\top x+b$。其中 $w$ 是回归系数向量，$b$ 是截距。",
          "body": [
            "当其他特征固定时，$x_d$ 每增加一个单位，模型给出的条件均值增加 $w_d$ 个单位。截距 $b$ 是 $x=0$ 时的条件均值。单个观测值允许偏离这一均值。",
            "把响应变量与其真实条件均值的差记作**随机误差** $\\varepsilon$。由条件期望的性质，$\\mathbb E[\\varepsilon\\mid x]=0$。若进一步假定误差服从方差固定的高斯分布，就得到高斯线性回归。"
          ],
          "formula": "$$y=w^\\top x+b+\\varepsilon,\\qquad\\mathbb E[y\\mid x]=w^\\top x+b$$",
          "note": "“线性”针对模型参数。用 $x$ 与 $x^2$ 作特征时，$b+w_1x+w_2x^2$ 仍然对参数线性。",
          "page": 3
        },
        {
          "title": "高斯线性回归的条件似然",
          "en": "Conditional Likelihood in Gaussian Linear Regression",
          "definition": "高斯线性回归的条件似然是给定全部输入后，将观测响应的联合高斯密度视为参数 $w,b,\\sigma^2$ 的函数。",
          "body": [
            "设 $N$ 个观测的误差在给定输入后相互独立，均服从 $\\mathcal N(0,\\sigma^2)$，其中 $\\sigma^2>0$。所有观测具有相同误差方差的假设称为**同方差性**。",
            "记 $r_n=y_n-w^\\top x_n-b$。将 $N$ 个条件高斯密度相乘得到 $L=(2\\pi\\sigma^2)^{-N/2}\\exp[-\\sum_n r_n^2/(2\\sigma^2)]$。取负对数可将乘积化为求和。"
          ],
          "formula": "$$-\\log L=\\frac N2\\log(2\\pi\\sigma^2)+\\frac{1}{2\\sigma^2}\\sum_{n=1}^N r_n^2$$",
          "note": "对 $w,b$ 求最优值时，固定 $\\sigma^2$ 后第一项是常数。若同时估计 $\\sigma^2$，该项必须保留。对似然本身求导时还要用 $\\nabla L=L\\nabla\\log L$。",
          "page": 7
        },
        {
          "title": "普通最小二乘法",
          "en": "Ordinary Least Squares (OLS)",
          "definition": "普通最小二乘法选择使观测值与模型拟合值之间的残差平方和最小的回归系数和截距。",
          "body": [
            "把第 $n$ 个样本的转置 $x_n^\\top$ 放在矩阵 $X\\in\\mathbb R^{N\\times D}$ 的第 $n$ 行，得到**设计矩阵**。令 $y=(y_1,\\ldots,y_N)^\\top$。为同时求解截距，定义 $\\tilde X=[\\mathbf1,X]$、$\\theta=(b,w^\\top)^\\top$，其中 $\\mathbf1$ 是全 1 列向量。",
            "拟合向量为 $\\tilde X\\theta$，残差向量为 $y-\\tilde X\\theta$。在上一节的高斯噪声假设下，负对数似然随残差平方和严格递增，所以最大似然估计与普通最小二乘估计对回归参数给出相同的解。"
          ],
          "formula": "$$\\hat\\theta_{\\mathrm{OLS}}=\\arg\\min_\\theta\\|y-\\tilde X\\theta\\|_2^2$$",
          "note": "最小二乘法本身只指定优化目标，无须假定误差服从高斯分布。高斯假设使它具有最大似然解释。",
          "page": 9
        },
        {
          "title": "正规方程与正交投影",
          "en": "Normal Equations and Orthogonal Projection",
          "definition": "正规方程是令最小二乘目标对参数的梯度等于零所得的线性方程组。其几何含义是拟合残差与设计矩阵的每一列正交。",
          "body": [
            "将目标展开为 $y^\\top y-2\\theta^\\top\\tilde X^\\top y+\\theta^\\top\\tilde X^\\top\\tilde X\\theta$。对 $\\theta$ 求梯度，得到 $2\\tilde X^\\top(\\tilde X\\theta-y)$。该目标是凸二次函数，梯度为零即达到最小值。",
            "正规方程也可写成 $\\tilde X^\\top(y-\\tilde X\\hat\\theta)=0$。因此 $\\tilde X\\hat\\theta$ 是 $y$ 在 $\\tilde X$ 列空间上的正交投影。若含截距列，拟合后所有残差之和为零。"
          ],
          "formula": "$$\\tilde X^\\top\\tilde X\\hat\\theta=\\tilde X^\\top y$$",
          "note": "若 $\\tilde X$ 列满秩，则 $\\hat\\theta=(\\tilde X^\\top\\tilde X)^{-1}\\tilde X^\\top y$ 唯一。列不满秩时参数解不唯一，但拟合向量仍唯一，可用伪逆求最小范数解。",
          "page": 9
        },
        {
          "title": "残差与拟合度度量",
          "en": "Residuals and Goodness of Fit",
          "definition": "残差是观测响应与拟合值之差。残差平方和（RSS）度量样本上平方误差的总量，均方根误差（RMSE）是平均平方误差的平方根。",
          "body": [
            "拟合完成后，$r_n=y_n-\\hat y_n$ 可由数据计算。随机误差 $\\varepsilon_n=y_n-\\mathbb E[y_n\\mid x_n]$ 依赖未知的真实条件均值。即使模型假设正确，残差与随机误差也通常不相等。",
            "在高斯线性回归中，先取得最小残差平方和，再令负对数似然关于 $\\sigma^2$ 的导数为零。若 $\\mathrm{RSS}>0$，得到 $\\widehat\\sigma^2_{\\mathrm{ML}}=\\mathrm{RSS}/N$。"
          ],
          "formula": "$$\\mathrm{RSS}=\\sum_{n=1}^N(y_n-\\hat y_n)^2,\\qquad\\mathrm{RMSE}=\\sqrt{\\mathrm{RSS}/N}$$",
          "note": "RMSE 与 $y$ 具有相同量纲。含截距、设计矩阵列满秩且 $N>D+1$ 时，在上述模型下，误差方差的无偏估计为 $\\mathrm{RSS}/(N-D-1)$。",
          "page": 24
        },
        {
          "title": "最大后验估计与岭回归",
          "en": "Maximum A Posteriori Estimation and Ridge Regression",
          "definition": "岭回归在残差平方和中加入回归系数的平方二范数惩罚。高斯线性模型采用零均值各向同性高斯权重先验时，岭回归对应于权重的最大后验估计。",
          "body": [
            "令 $w\\sim\\mathcal N(0,\\alpha^2I)$，不惩罚截距 $b$。忽略与 $w,b$ 无关的常数，负对数后验目标是 $\\mathrm{RSS}/(2\\sigma^2)+\\|w\\|_2^2/(2\\alpha^2)$。乘以 $2\\sigma^2$ 后，正则化系数为 $\\lambda=\\sigma^2/\\alpha^2$。",
            "对 $b$ 求导得到 $\\hat b=\\bar y-\\hat w^\\top\\bar x$，其中 $\\bar x,\\bar y$ 分别为样本特征和响应的均值。令 $X_c$ 的每一行为 $(x_n-\\bar x)^\\top$，$y_c=y-\\bar y\\mathbf1$。代回目标得到 $\\|y_c-X_cw\\|_2^2+\\lambda\\|w\\|_2^2$。"
          ],
          "formula": "$$\\hat w_{\\mathrm{ridge}}=(X_c^\\top X_c+\\lambda I)^{-1}X_c^\\top y_c$$",
          "note": "$\\lambda>0$ 时，$X_c^\\top X_c+\\lambda I$ 正定，即使 $X_c$ 的列线性相关，回归系数仍有唯一解。若对截距也施加相同惩罚，则改用增广设计矩阵直接求解。",
          "page": 31
        },
        {
          "title": "Lasso 回归与稀疏性",
          "en": "Least Absolute Shrinkage and Selection Operator (Lasso)",
          "definition": "Lasso 回归在残差平方和中加入回归系数的一范数惩罚，即各系数绝对值之和。它可以使部分估计系数恰好等于零，得到稀疏解。",
          "body": [
            "若各个权重独立且服从密度为 $p(w_d)=(\\gamma/2)e^{-\\gamma|w_d|}$ 的拉普拉斯分布，则其负对数先验为 $\\gamma\\sum_d|w_d|$ 加上常数。配合高斯似然，按残差平方和的尺度得到 $\\lambda=2\\sigma^2\\gamma$。",
            "沿用截距不受惩罚的约定，中心化后可直接对 $w$ 求解。由于绝对值函数在零点不可导，通常使用坐标下降法或近端梯度法。"
          ],
          "formula": "$$\\hat w_{\\mathrm{lasso}}\\in\\arg\\min_w\\left\\{\\|y_c-X_cw\\|_2^2+\\lambda\\sum_{d=1}^D|w_d|\\right\\}$$",
          "note": "岭回归通常连续缩小系数，Lasso 可以同时完成变量选择。比较不同特征的惩罚强度时，应注意特征的尺度。",
          "page": 36
        },
        {
          "title": "坐标下降与软阈值算子",
          "en": "Coordinate Descent and Soft Thresholding",
          "definition": "坐标下降法每次固定其余参数，仅最小化目标函数关于一个参数的部分，随后依次更新各坐标。Lasso 的单坐标更新可以写成软阈值形式。",
          "body": [
            "记 $u_d$ 为中心化矩阵 $X_c$ 的第 $d$ 列，定义排除该列贡献后的部分残差 $r^{(-d)}=y_c-\\sum_{j\\ne d}u_jw_j$。固定其他系数后，单变量目标为 $\\|r^{(-d)}-u_dw_d\\|_2^2+\\lambda|w_d|$。",
            "记 $z_d=u_d^\\top r^{(-d)}$。分别在正半轴和负半轴求导，再考察零点，得到下式。若 $|z_d|\\le\\lambda/2$，则该坐标的最优值恰好为零。"
          ],
          "formula": "$$w_d\\leftarrow\\frac{\\operatorname{sign}(z_d)\\max(|z_d|-\\lambda/2,0)}{u_d^\\top u_d}$$",
          "note": "这里要求 $u_d^\\top u_d>0$。若目标函数写为 $\\tfrac12\\mathrm{RSS}+\\lambda\\|w\\|_1$，则对应阈值为 $\\lambda$。阈值取决于损失的系数。",
          "page": 40
        },
        {
          "title": "贝叶斯线性回归与权重后验",
          "en": "Bayesian Linear Regression and Weight Posterior",
          "definition": "贝叶斯线性回归为回归参数指定先验分布，观测数据后用贝叶斯公式求参数的后验分布。在线性高斯似然与高斯先验下，权重的后验仍为高斯分布。",
          "body": [
            "按第四次作业的条件固定截距 $b$，令 $y_b=y-b\\mathbf1$。设噪声方差 $\\sigma^2$ 已知，$w\\sim\\mathcal N(m_0,S_0)$，$S_0$ 正定。负对数后验中与权重有关的部分为 $\\|y_b-Xw\\|^2/(2\\sigma^2)+(w-m_0)^\\top S_0^{-1}(w-m_0)/2$。",
            "将上式配方为 $\\tfrac12(w-m)^\\top S^{-1}(w-m)$ 加常数。对照二次项与一次项，得到后验 $w\\mid\\mathcal D,b\\sim\\mathcal N(m,S)$，其均值和协方差如下。"
          ],
          "formula": "$$\\begin{aligned}S&=(S_0^{-1}+\\sigma^{-2}X^\\top X)^{-1},\\\\m&=S(S_0^{-1}m_0+\\sigma^{-2}X^\\top y_b).\\end{aligned}$$",
          "note": "若 $m_0=0$ 且 $S_0=\\alpha^2I$，后验均值与众数相同，等于固定截距下的岭回归解。若截距也有高斯先验，可将其并入参数向量一同更新。",
          "page": 60
        },
        {
          "title": "后验预测分布",
          "en": "Posterior Predictive Distribution",
          "definition": "后验预测分布是给定训练集和新输入时，新响应变量的条件分布。它通过对权重后验分布积分得到。",
          "body": [
            "对新输入 $x_*$，令 $y_*=w^\\top x_*+b+\\varepsilon_*$，新噪声 $\\varepsilon_*\\sim\\mathcal N(0,\\sigma^2)$ 与权重和训练数据独立。给定训练集后，$w^\\top x_*$ 是高斯随机变量的线性组合，均值为 $x_*^\\top m$，方差为 $x_*^\\top Sx_*$。",
            "加上固定的截距会改变预测均值，加上独立的观测噪声会使预测方差增加 $\\sigma^2$。因此模型对新观测的预测方差包含两部分。"
          ],
          "formula": "$$y_*\\mid x_*,\\mathcal D,b\\sim\\mathcal N(x_*^\\top m+b,\\ \\sigma^2+x_*^\\top Sx_*)$$",
          "note": "若预测目标为无噪声的回归函数值 $f(x_*)=w^\\top x_*+b$，其后验方差仅为 $x_*^\\top Sx_*$。",
          "page": 73
        },
        {
          "title": "广义线性模型",
          "en": "Generalized Linear Model (GLM)",
          "definition": "广义线性模型假定响应的条件分布属于指数分布族，并通过连接函数把响应的条件均值与线性预测量联系起来。",
          "body": [
            "本讲采用的**指数分布族**可将概率质量函数或密度写成 $p(y\\mid\\eta,\\phi)=h(y,\\phi)\\exp[(y\\eta-A(\\eta))/\\phi]$。其中 $\\eta$ 是自然参数，$\\phi>0$ 是离散度参数（尺度参数），$h$ 与 $\\eta$ 无关，$A$ 保证总概率为 1。",
            "**连接函数** $g$ 将响应的条件均值映射为线性预测量。当 $g(\\mu)=\\eta$ 时，称为**典范连接**。此时，课件中的自然参数可直接写成 $\\eta=w^\\top x+b$。",
            "高斯线性回归使用恒等连接 $g(\\mu)=\\mu$。二项逻辑回归使用对数几率连接 $g(\\mu)=\\log[\\mu/(1-\\mu)]$。对计数响应，泊松回归常使用对数连接 $g(\\mu)=\\log\\mu$。"
          ],
          "formula": "$$g(\\mu)=w^\\top x+b,\\qquad \\mu=\\mathbb E[y\\mid x]$$",
          "note": "给定连接函数后，预测条件均值要使用逆函数 $g^{-1}$。例如逻辑回归的对数几率连接的逆函数就是 Sigmoid。",
          "page": 78
        }
      ],
      "example": {
        "title": "给定一元线性回归训练集 $(1,5),(2,6),(3,10)$。拟合 $y=wx+b+\\varepsilon$，其中误差独立同分布于 $\\mathcal N(0,\\sigma^2)$。求最小二乘解、噪声方差的最大似然估计与 $x_*=4$ 时的预测均值。",
        "steps": [
          "计算样本均值，得 $\\bar x=2$、$\\bar y=7$。中心化后的输入为 $(-1,0,1)^\\top$，输出为 $(-2,-1,3)^\\top$。",
          "由中心化的正规方程，$\\hat w=\\sum_n(x_n-\\bar x)(y_n-\\bar y)/\\sum_n(x_n-\\bar x)^2=(2+0+3)/(1+0+1)=5/2$。",
          "截距 $\\hat b=\\bar y-\\hat w\\bar x=7-(5/2)\\times2=2$。三个样本的拟合值依次为 $4.5,7,9.5$。",
          "残差依次为 $0.5,-1,0.5$，和为零。残差平方和为 $1.5$，所以 $\\widehat\\sigma^2_{\\mathrm{ML}}=1.5/3=0.5$。",
          "代入新输入，预测均值为 $\\hat y_*=(5/2)\\times4+2=12$。"
        ]
      },
      "pitfalls": [
        "截距是否需要正则化取决于题设。仅惩罚斜率时，可以先中心化，再根据样本均值恢复截距。",
        "将残差平方和改用均方误差后，保持同一最优解需要同时把正则化系数除以 $N$。",
        "最大后验估计给出参数的一个点估计，后验预测还需考虑参数的不确定性以及预测对象是否含观测噪声。"
      ],
      "check": {
        "type": "简答",
        "q": "给定 $(1,5),(2,6),(3,10)$，最小化 $\\sum_n(y_n-wx_n-b)^2+3w^2$。写出斜率和截距，并说明正则化对这两个参数的影响。",
        "a": "由截距的一阶条件得 $b=7-2w$。中心化后 $X_c^\\top y_c=5$、$X_c^\\top X_c=2$，故 $w=5/(2+3)=1$，$b=5$。斜率由 $2.5$ 缩小到 1。截距没有直接受惩罚，但会随斜率调整，使拟合直线仍经过均值点 $(2,7)$。"
      },
      "title": "线性回归",
      "stage": 1
    },
    {
      "id": 6,
      "lead": "多层感知机（Multilayer Perceptron，MLP，课件亦称多层感知器）是含有隐藏层的全连接前馈神经网络。其模型由逐层复合的函数定义，训练时根据损失函数对各层参数的梯度更新权重和偏置。",
      "tags": [
        "前向传播",
        "反向传播",
        "激活函数",
        "正则化"
      ],
      "sections": [
        {
          "title": "多层感知机",
          "en": "Multilayer Perceptron (MLP)",
          "definition": "多层感知机是由输入层、一个或多个隐藏层和输出层组成的前馈神经网络。相邻层之间通常全连接，隐藏层采用非线性激活函数。",
          "body": [
            "前馈指信息从输入传向输出，网络中的有向连接不形成环。全连接指本层每个神经元都接收上一层所有单元的输出。隐藏层的输出是由训练数据学习得到的中间特征。",
            "令 $x\\in\\mathbb R^D$ 为单个样本的列向量，$f_\\ell$ 表示第 $\\ell$ 层的映射，$\\theta$ 为所有层的可学习参数。网络整体是各层映射的复合。"
          ],
          "formula": "$$\\hat y=f_\\theta(x)=f_L\\big(f_{L-1}(\\cdots f_1(x))\\big)$$",
          "note": "这里输入层记为第 0 层，$L$ 表示含参数的层数。一个隐藏层加一个输出层构成两层感知机。",
          "page": 7
        },
        {
          "title": "神经元与前向传播",
          "en": "Neuron and Forward Propagation",
          "definition": "神经元是对输入进行加权求和、加上偏置并施加激活函数的计算单元。前向传播是给定输入和参数后依次求出各层输出的过程。",
          "body": [
            "记 $o^{(0)}=x$。第 $\\ell$ 层第 $j$ 个单元的激活前输入为 $h_j^{(\\ell)}=b_j^{(\\ell)}+\\sum_i w_{ij}^{(\\ell)}o_i^{(\\ell-1)}$，其中 $w_{ij}^{(\\ell)}$ 从上一层的第 $i$ 个单元连到本层的第 $j$ 个单元。",
            "按课件的权重下标约定，若相邻两层分别有 $n_{\\ell-1}$ 和 $n_\\ell$ 个单元，则 $W^{(\\ell)}$ 的形状为 $n_{\\ell-1}\\times n_\\ell$。将各单元的计算写成矩阵形式如下。"
          ],
          "formula": "$$\\begin{aligned}h^{(\\ell)}&=(W^{(\\ell)})^\\top o^{(\\ell-1)}+b^{(\\ell)},\\\\o^{(\\ell)}&=\\varphi_\\ell(h^{(\\ell)}).\\end{aligned}$$",
          "note": "$h^{(\\ell)}$、$o^{(\\ell)}$ 和偏置 $b^{(\\ell)}$ 都是 $n_\\ell$ 维列向量。该全连接层共有 $(n_{\\ell-1}+1)n_\\ell$ 个参数。",
          "page": 13
        },
        {
          "title": "激活函数",
          "en": "Activation Function",
          "definition": "激活函数是将神经元的激活前输入转换为输出的函数。隐藏层采用非线性激活函数，使网络能表示非线性映射。",
          "body": [
            "仿射变换是线性变换与常数平移之和。若所有层都使用恒等激活函数，多次仿射变换复合后仍是一个仿射变换，因而不能仅靠增加层数解决异或（XOR）这类线性不可分的分类问题。",
            "Sigmoid 的值域为 $(0,1)$，双曲正切函数的值域为 $(-1,1)$。两者在输入的绝对值很大时都会趋于饱和，导数接近零。修正线性单元（ReLU）在正半轴的导数恒为 1，在负半轴的导数为 0。"
          ],
          "formula": "$$\\begin{aligned}\\sigma(u)&=(1+e^{-u})^{-1},\\\\\\tanh u&=\\frac{e^u-e^{-u}}{e^u+e^{-u}},\\\\\\operatorname{ReLU}(u)&=\\max(0,u).\\end{aligned}$$",
          "note": "$\\sigma'(u)=\\sigma(u)[1-\\sigma(u)]$，$\\tanh'(u)=1-\\tanh^2u$。ReLU 在零点不可导，实现中通常约定该点的反向传播导数为 0。",
          "page": 66
        },
        {
          "title": "输出层与损失函数",
          "en": "Output Layer and Loss Function",
          "definition": "输出层把最后一个隐藏层的表示转换为预测值。损失函数 $J$ 用一个标量衡量单个样本的预测值与目标值之间的差异。",
          "body": [
            "对 $K$ 类互斥分类，$h^{(L)}$ 是未归一化的类别得分（logits），经 Softmax 转换为概率向量 $\\hat y$。独热标签 $y$ 仅在真实类别 $c$ 处为 1，其余分量为 0。",
            "采用交叉熵损失时，将 Softmax 代入可得 $J=-h_c^{(L)}+\\log\\sum_k\\exp(h_k^{(L)})$。第一项的梯度为 $-y$，第二项的梯度为 $\\hat y$。"
          ],
          "formula": "$$\\hat y_k=\\frac{\\exp(h_k^{(L)})}{\\sum_j\\exp(h_j^{(L)})},\\qquad J=-\\sum_{k=1}^K y_k\\log\\hat y_k$$",
          "note": "对回归任务，常用恒等输出 $\\hat y=h^{(L)}$ 和平方损失 $J=\\tfrac12\\|\\hat y-y\\|_2^2$。这两种特定组合均满足 $\\nabla_{h^{(L)}}J=\\hat y-y$。",
          "page": 20
        },
        {
          "title": "反向传播与参数梯度",
          "en": "Backpropagation (BP)",
          "definition": "反向传播（也称误差反向传播）是从标量损失出发，按计算图的逆序应用链式法则并复用中间结果，计算各参数偏导数的算法。",
          "body": [
            "定义误差信号 $\\delta^{(\\ell)}=\\nabla_{h^{(\\ell)}}J$。先根据输出层和损失函数求出 $\\delta^{(L)}$。若隐藏层逐元素激活，单元 $i$ 对所有后继单元的影响需相加，再乘以本单元的激活函数导数。",
            "由于 $\\partial h_j^{(\\ell)}/\\partial w_{ij}^{(\\ell)}=o_i^{(\\ell-1)}$，单条连接的权重梯度为 $o_i^{(\\ell-1)}\\delta_j^{(\\ell)}$。该单元的激活前输入对其偏置的偏导为 1，因此偏置梯度等于误差信号。"
          ],
          "formula": "$$\\begin{aligned}\\delta^{(\\ell)}&=(W^{(\\ell+1)}\\delta^{(\\ell+1)})\\odot\\varphi_\\ell'(h^{(\\ell)}),\\\\\\nabla_{W^{(\\ell)}}J&=o^{(\\ell-1)}(\\delta^{(\\ell)})^\\top,\\\\\\nabla_{b^{(\\ell)}}J&=\\delta^{(\\ell)}.\\end{aligned}$$",
          "note": "$\\odot$ 表示对应元素相乘。权重梯度是两个列向量的外积，形状必须与原权重矩阵一致。课件第 38–41 页给出向量形式。",
          "page": 24
        },
        {
          "title": "小批量随机梯度下降",
          "en": "Mini-batch Stochastic Gradient Descent (SGD)",
          "definition": "小批量随机梯度下降是每次从训练集抽取一批样本，用该批的平均损失梯度估计全体训练样本的平均梯度并更新参数的一阶优化方法。",
          "body": [
            "设训练集有 $N$ 个样本，$\\mathcal B_t$ 为第 $t$ 次更新使用的样本下标集，$m=|\\mathcal B_t|$。当每次只取一个样本时，得到单样本随机梯度下降。每次使用全部样本则得到批量梯度下降。",
            "反向传播负责计算梯度，优化算法规定如何使用梯度更新参数。动量法累积历史更新方向，Adam 则分别估计梯度的一阶矩和二阶原点矩，进行偏差校正后调节各参数的更新幅度。"
          ],
          "formula": "$$g_t=\\frac1m\\sum_{i\\in\\mathcal B_t}\\nabla_\\theta J_i(\\theta_t),\\qquad\\theta_{t+1}=\\theta_t-\\eta_t g_t$$",
          "note": "$\\eta_t>0$ 是学习率。若目标定义为批内损失之和，求梯度时不除以 $m$。两种约定的更新幅度相差 $m$ 倍。",
          "page": 17
        },
        {
          "title": "梯度消失与梯度爆炸",
          "en": "Vanishing and Exploding Gradients",
          "definition": "梯度消失是梯度在向较早层传播时幅值持续衰减的现象。梯度爆炸是该幅值随传播深度迅速增大的现象。",
          "body": [
            "雅可比矩阵 $A_\\ell=\\partial o^{(\\ell)}/\\partial o^{(\\ell-1)}$ 的第 $(i,j)$ 项是本层第 $i$ 个输出对上一层第 $j$ 个输出的偏导。多层反向传播涉及这些矩阵转置的连乘。",
            "若各层雅可比矩阵的算子范数均不超过同一个 $q<1$，梯度范数至多按 $q$ 的幂次衰减。若多个变换沿相关方向连续放大向量，则可能出现梯度爆炸。单层范数大于 1 不足以推出梯度必然爆炸。"
          ],
          "formula": "$$\\nabla_{o^{(k)}}J=A_{k+1}^\\top\\cdots A_L^\\top\\nabla_{o^{(L)}}J$$",
          "note": "合理初始化、非饱和激活区间与残差连接有助于缓解梯度消失。对梯度 $g$ 做范数裁剪时，若 $\\|g\\|_2>\\tau>0$，则以 $\\tau g/\\|g\\|_2$ 代替原梯度，限制其模长而保持方向。",
          "page": 60
        },
        {
          "title": "残差连接",
          "en": "Residual Connection",
          "definition": "残差连接是把一个模块的输入通过快捷路径与该模块的变换结果相加的网络结构。",
          "body": [
            "设待拟合的映射为 $H(u)$，残差分支学习 $F(u)=H(u)-u$。输入与输出同维时可直接相加，这条恒等路径不引入可学习参数。",
            "若 $F$ 可微，残差模块的雅可比矩阵包含单位矩阵 $I$。反向传播时梯度有一项能沿恒等路径直接传递，从而缓解深层网络的优化困难。"
          ],
          "formula": "$$H(u)=u+F(u),\\qquad \\frac{\\partial H}{\\partial u}=I+\\frac{\\partial F}{\\partial u}$$",
          "note": "维度不一致时可用投影 $Pu$ 替代 $u$。若 $P$ 可学习，快捷路径也有参数。残差连接不能保证各层梯度均非零。",
          "page": 77
        },
        {
          "title": "批标准化",
          "en": "Batch Normalization (BN)",
          "definition": "批标准化（也称批量归一化）是在训练时按特征统计小批量样本的均值和方差，进行标准化后再施加可学习的缩放和平移的操作。",
          "body": [
            "以全连接层的某一维特征为例，设其批内数值为 $u_1,\\ldots,u_m$。批均值为 $\\mu_\\mathcal B=m^{-1}\\sum_i u_i$，批方差为 $\\sigma_\\mathcal B^2=m^{-1}\\sum_i(u_i-\\mu_\\mathcal B)^2$。",
            "训练时使用当前批次的统计量，常规推断时使用由训练数据估计并保存的统计量。后者可以用训练集重新估计，也可在训练过程中按移动平均更新。"
          ],
          "formula": "$$v_i=\\gamma\\frac{u_i-\\mu_\\mathcal B}{\\sqrt{\\sigma_\\mathcal B^2+\\varepsilon}}+\\beta$$",
          "note": "$\\varepsilon>0$ 用于保证数值稳定，$\\gamma,\\beta$ 是每维特征的可学习参数。缩放和平移后，输出的均值和方差不必为 0 和 1。",
          "page": 48
        },
        {
          "title": "早停法与权重正则化",
          "en": "Early Stopping and Weight Regularization",
          "definition": "早停法是根据验证集表现选择训练停止时刻和模型参数的正则化方法。权重正则化通过在训练目标中显式加入权重惩罚项限制模型复杂度。",
          "body": [
            "训练过程中定期计算验证误差，保存迄今误差最低的参数。若连续若干次评估都没有改善，则终止训练，恢复已保存的最佳参数。这个允许等待的次数是超参数。",
            "设共评估了 $T$ 次，$\\theta_t$ 是第 $t$ 次评估时的参数，$L_{\\rm val}$ 为验证集平均损失。早停法从这些候选参数中进行选择。"
          ],
          "formula": "$$t^\\ast\\in\\arg\\min_{1\\le t\\le T}L_{\\rm val}(\\theta_t),\\qquad\\hat\\theta=\\theta_{t^\\ast}$$",
          "note": "$\\ell_2$ 正则化可写为在训练目标上加 $\\lambda\\sum_\\ell\\|W^{(\\ell)}\\|_F^2$，其中矩阵的 Frobenius 范数平方为所有元素的平方和。两种方法都可缓解过拟合，通常所得参数并不相同。",
          "page": 81
        },
        {
          "title": "随机失活",
          "en": "Dropout",
          "definition": "随机失活是在训练时对选定层的激活值施加随机二值掩码，使部分单元在该次前向传播中输出零的正则化方法。",
          "body": [
            "设保留概率为 $p\\in(0,1]$，每个掩码变量 $m_i$ 独立采样，取值 1 的概率为 $p$。若直接使用 $m_io_i$，其条件期望为 $po_i$，可在推断时对相应激活乘以 $p$。",
            "另一种常用实现称为反向缩放 Dropout（inverted dropout）。它在训练时将保留的激活值除以 $p$，从而保持单个激活的条件期望，常规推断时直接使用全部激活。"
          ],
          "formula": "$$m_i\\sim\\operatorname{Bernoulli}(p),\\qquad\\tilde o_i=\\frac{m_io_i}{p},\\qquad\\mathbb E[\\tilde o_i\\mid o_i]=o_i$$",
          "note": "丢弃概率为 $1-p$。随机掩码无需训练，标准 Dropout 不增加权重或偏置的数量。保持该层期望不意味着后续非线性网络的输出期望也严格不变。",
          "page": 88
        }
      ],
      "example": {
        "title": "设两层网络只有一个标量输入和一个 Sigmoid 隐藏单元。输入 $x=2$，隐藏层权重 $w=0$、偏置 $b=0$。输出层的两个权重为 $v_1=1,v_2=-1$，偏置分别为 $-0.5,0.5$。用 Softmax 与交叉熵损失，真实标签为 $y=(1,0)^\\top$。求各层权重和偏置的梯度。",
        "steps": [
          "前向传播得到 $h^{(1)}=wx+b=0$，$o^{(1)}=\\sigma(0)=0.5$。输出得分为 $(1\\times0.5-0.5,-1\\times0.5+0.5)^\\top=(0,0)^\\top$，所以 $\\hat y=(0.5,0.5)^\\top$。",
          "输出层的误差信号为 $\\delta^{(2)}=\\hat y-y=(-0.5,0.5)^\\top$，也是两个输出偏置的梯度。",
          "由 $\\partial J/\\partial v_j=o^{(1)}\\delta_j^{(2)}$，两个输出权重的梯度依次为 $-0.25,0.25$。",
          "隐藏层误差信号为 $\\delta^{(1)}=[1\\times(-0.5)+(-1)\\times0.5]\\times0.5(1-0.5)=-0.25$。",
          "由链式法则，$\\partial J/\\partial w=x\\delta^{(1)}=-0.5$，$\\partial J/\\partial b=\\delta^{(1)}=-0.25$。"
        ]
      },
      "pitfalls": [
        "计算隐藏层梯度时，应先对通向所有后继单元的贡献求和，再乘本层激活函数的导数。",
        "输出层误差信号 $\\hat y-y$ 与具体的输出函数及损失函数有关，不适用于任意组合。",
        "验证集用于选择早停时刻，测试集用于最终评价。根据测试误差选择停止时刻会引入评估偏差。"
      ],
      "check": {
        "type": "填空",
        "q": "设某神经元的激活前输入为 $h=wx+b$，$x=-3$，$\\partial J/\\partial h=0.2$。权重梯度和偏置梯度依次为多少？",
        "a": "根据链式法则，$\\partial J/\\partial w=0.2\\times(-3)=-0.6$，$\\partial J/\\partial b=0.2\\times1=0.2$。"
      },
      "title": "多层感知机",
      "stage": 2
    },
    {
      "id": 7,
      "lead": "卷积神经网络（Convolutional Neural Network，CNN）是采用卷积层提取网格结构数据局部特征的前馈神经网络。其基本结构由局部连接与参数共享决定。本讲对单个样本按高度、宽度、通道数的顺序记录特征张量的尺寸。",
      "tags": [
        "卷积层",
        "池化层",
        "全连接层",
        "感受野"
      ],
      "sections": [
        {
          "title": "卷积神经网络、张量与特征图",
          "en": "Convolutional Neural Network (CNN), Tensor and Feature Map",
          "definition": "卷积神经网络是使用卷积层提取局部特征的神经网络。**张量**是用多个下标索引的数值数组。二维卷积网络中，一个通道在各空间位置上的响应组成一张二维**特征图**，多张特征图按通道叠放构成下一层的输入。",
          "body": [
            "记 $X_{i,j,c}$ 为第 $i$ 行、第 $j$ 列、第 $c$ 个通道的数值。$H$ 和 $W$ 表示空间尺寸，$C_{\\rm in}$ 表示输入通道数。原始图像的通道可以是不同颜色分量，中间层的通道则表示卷积提取的不同特征。",
            "标准卷积层使用不同的卷积核生成不同的输出通道。若输出通道数为 $C_{\\rm out}$，则输出张量的最后一维为 $C_{\\rm out}$。"
          ],
          "formula": "$$X\\in\\mathbb R^{H\\times W\\times C_{\\rm in}},\\qquad Y\\in\\mathbb R^{H'\\times W'\\times C_{\\rm out}}$$",
          "note": "上式省略批量维度。一次处理 $N$ 个样本时，可在最前面增加一维 $N$。批量大小改变每次计算的输出总数，不改变该卷积层的可学习参数量。",
          "page": 16
        },
        {
          "title": "局部连接与参数共享",
          "en": "Local Connectivity and Parameter Sharing",
          "definition": "局部连接指一个输出单元只与上一层局部区域内的单元相连。参数共享指同一组权重用于多个空间位置的计算。",
          "body": [
            "若输入空间尺寸为 $H\\times W$，全连接单元需要 $HWC_{\\rm in}$ 个输入权重。局部连接单元只覆盖 $F_h\\times F_w$ 的区域，并取该区域内的全部输入通道。",
            "局部连接限制每个单元接收的输入数。参数共享进一步规定，同一个输出通道在不同位置使用同一组权重和同一偏置。不同输出通道通常有各自独立的参数。"
          ],
          "formula": "$$n_{\\rm local}=F_hF_w C_{\\rm in},\\qquad n_{\\rm dense}=HW C_{\\rm in}$$",
          "note": "这里比较的是单个输出单元对应的输入权重数，未包括偏置。没有参数共享的局部连接层仍需为不同位置分别学习权重。",
          "page": 8
        },
        {
          "title": "二维卷积层",
          "en": "Two-dimensional Convolutional Layer",
          "definition": "二维卷积层在各空间位置提取局部输入张量，计算其与卷积核的逐元素乘积之和，并可加上偏置。卷积核是对局部输入进行加权的可学习参数张量。",
          "body": [
            "设空间下标从 0 开始，$\\bar X$ 为边界处理后的输入，步长 $S$ 为窗口相邻两次移动的距离。第 $k$ 个卷积核 $W_{\\cdot,\\cdot,\\cdot,k}$ 的深度等于输入通道数，核内空间偏移分别为 $u,v$。",
            "固定输出位置 $(i,j)$ 与输出通道 $k$ 后，核内的两个空间下标和输入通道下标均参与求和。输出通道下标 $k$ 保留。因此一个标准卷积核在一个位置产生一个标量。"
          ],
          "formula": "$$z_{ijk}=b_k+\\sum_{u=0}^{F_h-1}\\sum_{v=0}^{F_w-1}\\sum_{c=1}^{C_{\\rm in}}W_{uvck}\\bar X_{iS+u,jS+v,c}$$",
          "note": "课件和常用深度学习实现均不翻转卷积核，严格按信号处理术语，这一运算是互相关。若该层配有激活函数 $\\varphi$，则 $Y_{ijk}=\\varphi(z_{ijk})$。",
          "page": 18
        },
        {
          "title": "卷积输出尺寸与参数量",
          "en": "Convolution Output Size and Parameter Count",
          "definition": "卷积输出的空间尺寸是卷积核按给定步长完整落在填充后输入上的可用位置数。参数量是该层所有独立可学习标量的总数。",
          "body": [
            "对单个空间方向，记输入长度为 $L$，卷积核长度为 $F$，步长为正整数 $S$，两端各补 $P$ 个零。窗口起点依次为 $0,S,2S,\\dots$，且不能超过 $L+2P-F$。以下假设 $L+2P\\ge F$，核内采样连续。",
            "分别对高度和宽度应用长度公式。对普通非分组卷积，每个输出通道包含 $F_hF_wC_{\\rm in}$ 个权重和一个可选偏置。令 $a=1$ 表示有偏置，$a=0$ 表示无偏置。"
          ],
          "formula": "$$\\begin{aligned}L'&=\\left\\lfloor\\frac{L+2P-F}{S}\\right\\rfloor+1,\\\\n_{\\rm param}&=(F_hF_w C_{\\rm in}+a)C_{\\rm out}.\\end{aligned}$$",
          "note": "$\\lfloor u\\rfloor$ 表示向下取整。当 $S=1$、$F$ 为奇数且 $P=(F-1)/2$ 时，输出长度等于输入长度。共享参数使参数量与输出的空间尺寸无关。",
          "page": 20
        },
        {
          "title": "感受野",
          "en": "Receptive Field",
          "definition": "一个输出单元的感受野是原始输入中所有可能影响该单元输出的位置构成的区域。沿网络逐层追溯局部连接，可以求得该区域的范围。",
          "body": [
            "对一维空间方向，记第 $\\ell$ 层一个单元的理论感受野长度为 $r_\\ell$，该层相邻单元的中心在原输入上的间距为 $j_\\ell$。输入层有 $r_0=j_0=1$。",
            "若本层窗口含 $F_\\ell$ 个连续位置，则最左与最右两个位置的中心相距 $(F_\\ell-1)j_{\\ell-1}$。在此基础上加上上一层感受野的长度即可求得本层的覆盖范围。"
          ],
          "formula": "$$r_\\ell=r_{\\ell-1}+(F_\\ell-1)j_{\\ell-1},\\qquad j_\\ell=S_\\ell j_{\\ell-1}$$",
          "note": "课件第 17 页也称感受野为感受域。这里假设无膨胀，并忽略边界截断。步长为 1 时，连续两层 $3\\times3$ 卷积的理论感受野为 $5\\times5$，中间加入非线性激活后通常不能合并为单层线性卷积。",
          "page": 22
        },
        {
          "title": "池化层",
          "en": "Pooling Layer",
          "definition": "池化层对每个通道的局部窗口分别进行统计汇总。常见操作有最大池化和平均池化，前者取窗口内的最大值，后者取算术平均值。",
          "body": [
            "令 $\\Omega_{ij}$ 表示输出位置 $(i,j)$ 对应的输入位置集合。若不进行填充，窗口内的位置数为 $|\\Omega_{ij}|=F_hF_w$。窗口边长和步长决定空间尺寸，普通逐通道池化保持通道数不变。",
            "当输出空间尺寸小于输入时，这种操作称为下采样。池化可以降低后续计算量，并减弱小范围输入位移对局部输出的影响，但一般不保证对任意平移完全不变。"
          ],
          "formula": "$$\\begin{aligned}Y^{\\max}_{ijc}&=\\max_{(u,v)\\in\\Omega_{ij}}X_{uvc},\\\\Y^{\\rm avg}_{ijc}&=\\frac1{|\\Omega_{ij}|}\\sum_{(u,v)\\in\\Omega_{ij}}X_{uvc}.\\end{aligned}$$",
          "note": "常规最大池化和平均池化没有可学习的权重或偏置。若平均池化包含填充，分母是否计入填充位置须按题设确定。",
          "page": 29
        },
        {
          "title": "展平与全连接层",
          "en": "Flattening and Fully Connected Layer",
          "definition": "展平是把单个样本的特征张量按固定顺序重排为向量。全连接层将该向量中的所有分量连接到每一个输出单元。",
          "body": [
            "若最后一层特征图的形状为 $H'\\times W'\\times C'$，展平得到列向量 $x\\in\\mathbb R^M$，其中 $M=H'W'C'$。展平只改变组织形式，不学习参数。",
            "令全连接层输出维度为 $K$，按第 6 讲的约定取 $W_{\\rm fc}\\in\\mathbb R^{M\\times K}$。分类任务可将输出得分 $z$ 经 Softmax 转换为类别概率。"
          ],
          "formula": "$$z=W_{\\rm fc}^{\\top}x+b,\\qquad n_{\\rm param}=(M+1)K$$",
          "note": "该计数包含 $K$ 个偏置，无偏置时为 $MK$。若先用全局平均池化将每个通道汇总为一个数，输入全连接层的维度降为 $C'$。",
          "page": 33
        },
        {
          "title": "卷积层与池化层的反向传播",
          "en": "Backpropagation through Convolution and Pooling",
          "definition": "卷积层的反向传播对同一参数在各位置产生的梯度贡献求和。池化层的反向传播根据所用的汇总函数，将输出梯度分配给相应的输入位置。",
          "body": [
            "对单个样本，记 $\\delta_{ijk}=\\partial J/\\partial z_{ijk}$，其中 $J$ 为损失。对一项权重 $W_{uvck}$ 而言，任意位置 $(i,j)$ 均使用该权重，局部偏导正好等于该位置对应的输入值。",
            "最大池化在窗口内最大值唯一时，梯度仅传给取得最大值的位置。平均池化将梯度均分给参与平均的所有位置。若不同窗口重叠，同一输入位置的各项梯度仍须相加。"
          ],
          "formula": "$$\\frac{\\partial J}{\\partial W_{uvck}}=\\sum_{i,j}\\delta_{ijk}\\bar X_{iS+u,jS+v,c},\\qquad\\frac{\\partial J}{\\partial b_k}=\\sum_{i,j}\\delta_{ijk}$$",
          "note": "最大值并列时，最大池化在该点可能不可导，实际计算按指定的索引或次梯度规则分配梯度。课件第 61–63 页专门讨论池化层的反向传播。",
          "page": 38
        },
        {
          "title": "膨胀卷积与深度可分离卷积",
          "en": "Dilated and Depthwise Separable Convolution",
          "definition": "膨胀卷积在卷积核相邻采样点之间引入固定间隔。深度可分离卷积把空间卷积和通道混合分成两个连续的步骤。",
          "body": [
            "若膨胀率为 $d$，核长为 $F$，则有效覆盖长度为 $1+d(F-1)$。在输出尺寸公式中使用这一有效长度。卷积核仍只有 $F$ 个采样点，膨胀本身不增加权重数。",
            "深度可分离卷积先对每个输入通道独立进行空间卷积，再用 $1\\times1$ 逐点卷积在通道间做线性组合。假设第一步每个输入通道只生成一个通道，下式比较两类卷积的权重数。"
          ],
          "formula": "$$\\begin{aligned}n_{\\rm standard}&=F_hF_wC_{\\rm in}C_{\\rm out},\\\\n_{\\rm separable}&=F_hF_wC_{\\rm in}+C_{\\rm in}C_{\\rm out}.\\end{aligned}$$",
          "note": "计数不含偏置。深度可分离卷积见课件第 83–84 页。通过通道分解减少参数和通过空间稀疏采样扩大感受野是两种不同的操作。",
          "page": 77
        }
      ],
      "example": {
        "title": "输入为 $32\\times32\\times3$。卷积层有 6 个 $5\\times5$ 卷积核，步长 1，无填充。其后接 $2\\times2$ 最大池化，步长 2，无填充。展平后接 10 个输出单元的全连接层。卷积层和全连接层均含偏置。求各层输出尺寸与总参数量。",
        "steps": [
          "每个卷积核覆盖 3 个输入通道。输出边长为 $(32-5)/1+1=28$，故卷积输出尺寸为 $28\\times28\\times6$。",
          "卷积层的参数量为 $(5\\times5\\times3+1)\\times6=456$。同一核在所有位置共享权重。",
          "池化后边长为 $(28-2)/2+1=14$，输出尺寸为 $14\\times14\\times6$，该层参数量为 0。",
          "展平得到 $14\\times14\\times6=1\\,176$ 维向量。全连接层输出 10 维，参数量为 $(1\\,176+1)\\times10=11\\,770$。",
          "总参数量为 $456+11\\,770=12\\,226$。"
        ]
      },
      "pitfalls": [
        "普通卷积核的深度等于输入通道数。输出通道数由卷积核的个数决定。",
        "特征图的元素数是输出激活值的个数。参数量按独立权重和偏置的个数计算。",
        "在不考虑边界的条件下，步长为 1 的卷积具有平移等变性，即输入平移时输出随之平移。平移不变性则要求输出保持不变。"
      ],
      "check": {
        "type": "填空",
        "q": "输入为 $15\\times15\\times8$，使用 12 个 $3\\times3$ 标准卷积核，步长 2，每侧零填充 1，不含偏置。输出尺寸与可训练参数量各是多少？",
        "a": "单边长度为 $\\lfloor(15+2-3)/2\\rfloor+1=8$。输出为 $8\\times8\\times12$，参数量为 $3\\times3\\times8\\times12=864$。"
      },
      "title": "卷积神经网络",
      "stage": 2
    },
    {
      "id": 8,
      "lead": "序列模型（Sequence Model）是一类以有序数据为研究对象、显式刻画不同位置间依赖关系的模型。循环神经网络通过递归更新隐藏状态来表示历史信息，Transformer 通过注意力机制计算不同位置之间的关联。本讲讨论两类模型如何表示和学习长期依赖关系。",
      "tags": [
        "循环神经网络",
        "LSTM 与 GRU",
        "自注意力",
        "Transformer"
      ],
      "sections": [
        {
          "title": "序列与序列建模",
          "en": "Sequences and Sequence Modeling",
          "definition": "序列是按位置或时间排列的一组元素。序列建模研究元素间的依赖关系，以及输入序列与预测目标之间的条件分布。",
          "body": [
            "设输入 $X=(x_1,\\ldots,x_T)$，每个 $x_t\\in\\mathbb R^D$。$T$ 表示序列长度，$D$ 表示单个元素的特征维数。不同样本的长度可以不同，序列内部的元素通常不满足相互独立的假设。",
            "序列分类为整个序列预测一个标签。序列标注为每个输入位置预测一个标签。序列到序列模型（Seq2Seq）允许输出序列长度 $M$ 与 $T$ 不同。自回归模型按条件概率的乘法公式分解输出序列的概率。"
          ],
          "formula": "$$p(y_1,\\ldots,y_M\\mid X)=\\prod_{t=1}^{M}p(y_t\\mid y_1,\\ldots,y_{t-1},X)$$",
          "note": "第 $t$ 项以输入序列和此前的输出为条件。对 $t=1$，没有先前的输出，第一项为 $p(y_1\\mid X)$。",
          "page": 4
        },
        {
          "title": "循环神经网络",
          "en": "Recurrent Neural Network (RNN)",
          "definition": "循环神经网络是以递归方式更新隐藏状态，并在各时间步共享状态转移参数的神经网络。隐藏状态是由当前输入与上一时刻状态共同决定的向量。",
          "body": [
            "沿用课件的记号，$h_t$ 表示激活前输入，$s_t\\in\\mathbb R^H$ 表示隐藏状态。给定初始状态 $s_0$，依时间顺序计算 $s_1,\\ldots,s_T$。逐位置分类时，每一步都可输出 $K$ 维的预测概率。",
            "令 $U\\in\\mathbb R^{H\\times D}$ 为输入权重，$W\\in\\mathbb R^{H\\times H}$ 为循环权重，$V\\in\\mathbb R^{K\\times H}$ 为输出权重，$b,c$ 分别为隐藏层与输出层的偏置。"
          ],
          "formula": "$$\\begin{aligned}h_t&=Ws_{t-1}+Ux_t+b,\\\\s_t&=\\tanh(h_t),\\\\\\hat y_t&=\\operatorname{softmax}(Vs_t+c).\\end{aligned}$$",
          "note": "包含单组偏置的基本循环单元共有 $H(D+H+1)$ 个参数，输出层另有 $K(H+1)$ 个参数。参数量与序列长度 $T$ 无关。课件第 14 页给出向量表示。",
          "page": 8
        },
        {
          "title": "随时间反向传播",
          "en": "Backpropagation Through Time (BPTT)",
          "definition": "随时间反向传播是将循环网络按时间展开为有向无环计算图，再沿时间逆序应用链式法则计算共享参数梯度的算法。",
          "body": [
            "逐位置分类若采用交叉熵损失，总损失可写为 $J=\\sum_t J_t$，其中 $J_t=-y_t^\\top\\log\\hat y_t$。令 $\\delta_t=\\partial J/\\partial h_t$。当前状态既影响本时刻的输出，也影响下一时刻的隐藏状态，故需要合并两条求导路径。",
            "在上一节的双曲正切循环网络中，取 $\\delta_{T+1}=0$，从 $T$ 逆推到 1。由于各时间步使用同一 $W$，其梯度是各时间步贡献的总和。"
          ],
          "formula": "$$\\begin{aligned}\\delta_t&=(1-s_t\\odot s_t)\\odot\\left[V^\\top(\\hat y_t-y_t)+W^\\top\\delta_{t+1}\\right],\\\\\\nabla_W J&=\\sum_{t=1}^{T}\\delta_t s_{t-1}^\\top.\\end{aligned}$$",
          "note": "$\\odot$ 为逐元素乘法。若仅在最后一步监督，则此前时间步没有直接输出损失项，但仍可从后续状态接收梯度。",
          "page": 15
        },
        {
          "title": "长期依赖与梯度问题",
          "en": "Long-term Dependencies and Gradient Propagation",
          "definition": "长期依赖指较早位置的信息会影响相隔多个时间步的预测。循环网络中，早期状态接收的梯度取决于连续多个状态转移的导数。",
          "body": [
            "令 $A_t=\\partial s_t/\\partial s_{t-1}$。对基本 RNN 有 $A_t=\\operatorname{diag}(1-s_t\\odot s_t)W$，其中 $\\operatorname{diag}$ 将向量的分量放在矩阵对角线上。",
            "若连续各步的雅可比矩阵范数都小于同一个 $q<1$，来自远期损失的梯度会随间隔增加而衰减。若同一方向的梯度连续受到放大，则可能出现梯度爆炸。"
          ],
          "formula": "$$\\frac{\\partial s_T}{\\partial s_t}=A_TA_{T-1}\\cdots A_{t+1}$$",
          "note": "梯度裁剪能限制梯度过大时的更新幅度。门控循环单元通过改变状态更新方式缓解长期依赖的学习困难。",
          "page": 35
        },
        {
          "title": "长短期记忆网络",
          "en": "Long Short-Term Memory (LSTM)",
          "definition": "长短期记忆网络是同时维护单元状态和隐藏状态，利用遗忘门、输入门及输出门控制信息传递的门控循环神经网络。",
          "body": [
            "本节用 $c_t$ 表示单元状态，对应课件第 40 页的 $h^{(t)}$，$s_t$ 表示该时刻输出的隐藏状态。门是取值在 $(0,1)$ 内的向量。对 $a\\in\\{f,i,o\\}$，各门由 $a_t=\\sigma(W_as_{t-1}+U_ax_t+b_a)$ 独立参数化。",
            "遗忘门 $f_t$ 决定上一单元状态的保留比例。输入门 $i_t$ 决定候选状态 $\\tilde c_t$ 的写入比例。输出门 $o_t$ 控制经双曲正切变换的单元状态向隐藏状态的传递。"
          ],
          "formula": "$$\\begin{aligned}\\tilde c_t&=\\tanh(W_cs_{t-1}+U_cx_t+b_c),\\\\c_t&=f_t\\odot c_{t-1}+i_t\\odot\\tilde c_t,\\\\s_t&=o_t\\odot\\tanh(c_t).\\end{aligned}$$",
          "note": "仅沿单元状态的直接加法路径，每步的导数为 $\\operatorname{diag}(f_t)$。当遗忘门接近 1 时，这条路径有助于保留梯度。三组门和一组候选状态共需 $4H(D+H+1)$ 个参数，按每组一个偏置向量计。",
          "page": 39
        },
        {
          "title": "门控循环单元",
          "en": "Gated Recurrent Unit (GRU)",
          "definition": "门控循环单元是只维护一个隐藏状态，用重置门和更新门分别控制候选状态生成及旧状态保留比例的循环单元。",
          "body": [
            "重置门 $r_t$ 与更新门 $z_t$ 均由当前输入和上一隐藏状态经仿射变换与 Sigmoid 得到，即 $a_t=\\sigma(W_as_{t-1}+U_ax_t+b_a)$，其中 $a$ 取 $r$ 或 $z$。",
            "采用下式的约定，重置门接近 0 的分量在计算候选状态时抑制相应的历史信息。更新门接近 1 的分量主要保留上一状态。另有教材以 $1-z_t$ 表示旧状态系数，此时更新门的作用相应互换。"
          ],
          "formula": "$$\\begin{aligned}\\tilde s_t&=\\tanh\\!\\big(W(r_t\\odot s_{t-1})+Ux_t+b\\big),\\\\s_t&=z_t\\odot s_{t-1}+(1-z_t)\\odot\\tilde s_t.\\end{aligned}$$",
          "note": "GRU 按复习纲要第 5 页补充，第 8 讲第 40 页为 LSTM 对照。GRU 无独立单元状态和输出门，按每组一个偏置向量计，其循环部分有 $3H(D+H+1)$ 个参数。",
          "page": 5,
          "sourceId": 15
        },
        {
          "title": "注意力机制",
          "en": "Attention Mechanism",
          "definition": "注意力机制根据查询向量与各键向量之间的匹配程度计算权重，再对键所对应的值向量作加权求和，得到上下文向量。",
          "body": [
            "设查询为 $q_i$（query），第 $j$ 个候选位置提供键 $k_j$（key）和值 $v_j$（value）。评分函数 $s(q_i,k_j)$ 给出二者的相关性得分。键决定如何计算权重，值决定参与加权求和的内容。",
            "对固定查询 $i$，沿全部候选键的位置 $j$ 施加 Softmax，得到非负且和为 1 的注意力权重 $\\alpha_{ij}$。每个权重乘对应的值向量，结果相加即为该查询的输出。"
          ],
          "formula": "$$\\alpha_{ij}=\\frac{\\exp s(q_i,k_j)}{\\sum_{\\ell=1}^n\\exp s(q_i,k_\\ell)},\\qquad c_i=\\sum_{j=1}^n\\alpha_{ij}v_j$$",
          "note": "$n$ 是键值对的数量。$c_i$ 和 $v_j$ 的维数一致。采用内积评分时，查询与键的维数必须相同，值向量的维数可以不同。",
          "page": 58
        },
        {
          "title": "缩放点积注意力",
          "en": "Scaled Dot-Product Attention",
          "definition": "缩放点积注意力以查询和键的内积除以键维数的平方根作为匹配得分，再经归一化得到值向量的组合权重。",
          "body": [
            "将 $m$ 个查询按行组成 $Q\\in\\mathbb R^{m\\times d_k}$，将 $n$ 个键和值按行组成 $K\\in\\mathbb R^{n\\times d_k}$、$V\\in\\mathbb R^{n\\times d_v}$。得分矩阵 $QK^\\top$ 的形状为 $m\\times n$。",
            "若查询和键的各分量相互独立、均值为零且方差为 1，则点积的方差为 $d_k$。除以 $\\sqrt{d_k}$ 后方差为 1，能减轻维数增大导致 Softmax 过于集中、梯度减小的问题。"
          ],
          "formula": "$$\\operatorname{Attention}(Q,K,V)=\\operatorname{softmax}_{\\rm row}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$$",
          "note": "Softmax 对每一行分别计算。$m\\times n$ 的权重矩阵右乘 $n\\times d_v$ 的值矩阵，得到 $m\\times d_v$ 的输出。",
          "page": 62
        },
        {
          "title": "自注意力与交叉注意力",
          "en": "Self-Attention and Cross-Attention",
          "definition": "自注意力的查询、键和值来自同一个输入序列。交叉注意力的查询来自一个序列，键和值来自另一个序列。",
          "body": [
            "设 $X\\in\\mathbb R^{T\\times D}$，每行是一个位置的输入表示。用不同的线性投影得到 $Q,K,V$。尽管它们来自相同输入，投影矩阵的不同使三者通常有不同数值。",
            "在编码器与解码器之间的交叉注意力中，解码器的当前表示提供查询，编码器的输出提供键和值。若目标序列有 $M$ 个位置、源序列有 $T$ 个位置，则权重矩阵的形状为 $M\\times T$。"
          ],
          "formula": "$$Q=XW^Q,\\quad K=XW^K,\\quad V=XW^V$$",
          "note": "这里用作业中的右乘记号，$W^Q,W^K$ 为 $D\\times d_k$，$W^V$ 为 $D\\times d_v$，分别对应课件第 71 页中列向量投影矩阵的转置。交叉注意力见第 89–90 页。",
          "page": 60
        },
        {
          "title": "多头注意力",
          "en": "Multi-Head Attention (MHA)",
          "definition": "多头注意力是将输入投影到多组不同的表示子空间，分别计算注意力，再沿特征维拼接各头输出并作线性投影的操作。",
          "body": [
            "设有 $H$ 个头。自注意力中，第 $j$ 个头的输出为 $Z_j=\\operatorname{Attention}(XW_j^Q,XW_j^K,XW_j^V)$。各头使用不同的投影参数，每个输出矩阵均为 $T\\times d_v$。",
            "按列拼接得到 $T\\times(Hd_v)$ 的矩阵。为使最终输出与输入有相同的特征维度 $D$，输出投影矩阵应满足 $W^O\\in\\mathbb R^{Hd_v\\times D}$。"
          ],
          "formula": "$$Z=\\operatorname{Concat}(Z_1,\\ldots,Z_H)W^O$$",
          "note": "不含偏置时，投影参数总数为 $H(2Dd_k+Dd_v)+Hd_vD$。序列长度影响得分矩阵的尺寸与计算量，不影响上述权重数量。",
          "page": 68
        },
        {
          "title": "Transformer 编码器与解码器",
          "en": "Transformer Encoder and Decoder",
          "definition": "Transformer 是以多头注意力和逐位置前馈网络为基本组成单元的序列模型。原始编码器将源序列转换为上下文表示，解码器据此自回归地生成目标序列。",
          "body": [
            "位置编码将位置相关的向量 $p_t$ 加到输入嵌入 $x_t$ 上，以引入序列顺序。编码器的每层先进行多头自注意力，再在各位置应用共享的前馈网络。解码器在掩码自注意力与前馈网络之间增加交叉注意力。",
            "逐位置前馈网络独立变换每个位置的特征，不混合不同位置。以列向量 $u$ 表示某一位置的输入，采用 ReLU 激活函数时，映射由两个仿射变换及其间的非线性函数组成。"
          ],
          "formula": "$$\\operatorname{FFN}(u)=W_2\\operatorname{ReLU}(W_1u+b_1)+b_2$$",
          "note": "各子层通常配有残差连接和层规范化（Layer Normalization）。层规范化在同一样本的同一位置上，按特征维度计算均值和方差，详见第 75–85 页。",
          "page": 55
        },
        {
          "title": "因果掩码",
          "en": "Causal Mask",
          "definition": "因果掩码是解码器自注意力中的位置约束，规定第 $i$ 个位置只能使用当前位置及之前位置的解码器输入。",
          "body": [
            "训练自回归解码器时，目标序列右移一位作为输入。预测 $y_i$ 时，输入的第 $i$ 项为 $y_{i-1}$，首项为起始标记。若允许访问第 $i+1$ 个输入，模型将直接获得待预测标签。",
            "在 Softmax 前，将禁止访问的位置的得分置为负无穷，其指数为 0。未被屏蔽位置沿行重新归一化。这样可以并行计算训练中所有位置的输出，同时保持因果约束。"
          ],
          "formula": "$$s_{ij}=\\begin{cases}q_i^\\top k_j/\\sqrt{d_k},&j\\le i,\\\\-\\infty,&j>i.\\end{cases}$$",
          "note": "因果自注意力的权重矩阵为下三角矩阵。通常的编码器自注意力不施加这一因果限制。",
          "page": 86
        }
      ],
      "example": {
        "title": "设单个查询 $q=(1,1)^\\top$，两个键为 $k_1=(\\sqrt2\\ln3,0)^\\top$、$k_2=(0,0)^\\top$，对应的值为 $v_1=(2,0)^\\top$、$v_2=(0,4)^\\top$。采用无掩码的缩放点积注意力，求注意力权重及输出向量。",
        "steps": [
          "查询与键的维数为 $d_k=2$。两个内积依次为 $\\sqrt2\\ln3$ 和 0。",
          "将内积除以 $\\sqrt{d_k}$，得到得分 $\\ln3$ 和 0。",
          "对两个得分计算 Softmax。由于 $\\exp(\\ln3)=3$、$\\exp(0)=1$，权重为 $3/4$ 和 $1/4$。",
          "代入值向量，$c=\\tfrac34(2,0)^\\top+\\tfrac14(0,4)^\\top=(1.5,1)^\\top$。权重和为 1，输出维数等于值向量维数。"
        ]
      },
      "pitfalls": [
        "RNN 在时间步之间共享参数。损失是否按时间步求和取决于任务的监督方式。",
        "LSTM 的输入门、遗忘门和输出门各有一组参数，候选单元状态另有一组。计算参数量时须明确是否包含输出层。",
        "多头注意力沿特征维拼接，保留查询的位置数。缩放系数由单头键维数决定。"
      ],
      "check": {
        "type": "简答",
        "q": "设多头自注意力的输入序列长度为 5，头数为 2，每头的键和查询为 4 维，值为 3 维。求单头得分矩阵、单头输出和两头拼接后的尺寸。",
        "a": "每头 $Q$ 和 $K$ 均为 $5\\times4$，因此 $QK^\\top$ 为 $5\\times5$。逐行归一化后乘 $5\\times3$ 的 $V$，得到 $5\\times3$ 的单头输出。两头按列拼接为 $5\\times6$，尚未经过输出投影。"
      },
      "title": "序列神经网络模型",
      "stage": 2
    },
    {
      "id": 9,
      "lead": "决策树（Decision Tree）是通过递归划分输入空间进行预测的树形模型。支持向量机（Support Vector Machine，SVM）是一类以最大化分类间隔为基本原则的分类模型。本讲研究决策树的特征选择、划分与剪枝，以及支持向量机的原问题、对偶问题和核函数。",
      "tags": [
        "非参数模型",
        "决策树",
        "信息增益",
        "基尼指数",
        "支持向量机",
        "核函数"
      ],
      "sections": [
        {
          "title": "非参数模型",
          "en": "Nonparametric Model",
          "definition": "非参数模型是模型复杂度不受预先指定的固定数量参数限制、可随样本量增长而增加的统计模型。",
          "body": [
            "**参数模型**预先规定函数形式和有限维参数向量。在特征维数 $D$ 固定时，线性函数 $f(x)=w^\\top x+b$ 只需 $D+1$ 个参数，增加训练样本不会改变这个数目。",
            "$k$ **近邻分类法**保留训练样本。对给定输入 $x$，先按距离选出最近的 $k$ 个训练样本，再统计各类票数，选择票数最多的一类。即使 $k$ 固定，参与近邻搜索的样本数仍随数据集增大。"
          ],
          "formula": "$$\\hat y(x)=\\arg\\max_{c\\in\\{1,\\ldots,K\\}}\\sum_{i\\in\\mathcal N_k(x)}\\mathbf 1\\{y_i=c\\}$$",
          "note": "$\\mathcal N_k(x)$ 为近邻下标集合，$\\mathbf 1$ 为指示函数，条件成立时取 1，否则取 0。非参数模型也可以有待学习的参数，如决策树中的划分阈值。",
          "page": 3
        },
        {
          "title": "决策树",
          "en": "Decision Tree",
          "definition": "决策树是一种有根树模型，其内部节点表示特征检验，分支表示检验结果，叶节点给出预测值。",
          "body": [
            "**根节点**包含全部训练样本。一个内部节点根据特征检验将到达该节点的样本划分到子节点。预测时，对输入依次执行从根到叶路径上的检验，最终到达唯一的叶节点。",
            "从根到某个叶节点的全部条件共同确定一个输入区域。若各叶节点都输出常数，则模型为**分段常数函数**。在等代价分类中，叶节点通常取训练样本的多数类，在平方损失回归中则取目标值的平均数。"
          ],
          "formula": "$$f(x)=\\sum_{\\ell=1}^{L}c_\\ell\\,\\mathbf 1\\{x\\in R_\\ell\\}$$",
          "note": "$L$ 为叶节点数，$R_\\ell$ 是第 $\\ell$ 个叶节点对应的区域，$c_\\ell$ 为该区域的数值输出或类别编码。各区域互不相交且覆盖输入空间。",
          "page": 5
        },
        {
          "title": "信息增益与 ID3 算法",
          "en": "Information Gain and Iterative Dichotomiser 3 (ID3)",
          "definition": "信息增益是按某一特征划分前的类别熵与划分后的条件熵之差，等于该特征与类别标签的互信息。",
          "body": [
            "设当前节点样本集为 $S$，第 $c$ 类的样本比例为 $p_c$。**经验熵** $H(S)=-\\sum_{c=1}^{K}p_c\\log_2 p_c$ 表示类别分布的不确定性。若全部样本同类，熵为零。以离散特征 $A$ 划分后，各非空子集的熵按其样本比例加权，所得均值为经验条件熵。",
            "**ID3 算法**在每个节点选择信息增益最大的可用特征，按该特征的不同取值建立分支，再用剩余特征递归建树。若样本同类则直接生成相应的叶节点，若特征用尽则取当前节点的多数类。若某个分支没有样本，则取父节点的多数类。"
          ],
          "formula": "$$\\operatorname{Gain}(S,A)=H(S)-\\sum_{v:\\,|S_v|>0}\\frac{|S_v|}{|S|}H(S_v)$$",
          "note": "$S_v=\\{(x_i,y_i)\\in S:A(x_i)=v\\}$。约定 $0\\log_2 0=0$，信息增益的单位为比特。ID3 的建树步骤见课件第 8 页。",
          "page": 10
        },
        {
          "title": "分类与回归树（CART）",
          "en": "Classification and Regression Trees (CART)",
          "definition": "分类与回归树是一种在各内部节点递归地进行二元划分，并在叶节点预测类别或连续数值的决策树模型。",
          "body": [
            "分类树通常采用**基尼指数** $G(S)=1-\\sum_{c=1}^{K}p_c^2$ 衡量节点的不纯度。它等于从节点的经验类别分布中独立抽取两次、两次类别不同的概率。所有样本同类时，基尼指数为零。",
            "设候选划分 $s$ 把 $S$ 分成两个非空子集 $S_L,S_R$。**条件基尼指数**是两个子节点基尼指数的加权平均，选择该值最小的划分。连续特征按 $x_j\\le t$ 与 $x_j>t$ 二分，候选阈值可取相邻不同取值的中点。离散特征可按取值是否属于指定集合来二分。"
          ],
          "formula": "$$G(S\\mid s)=\\frac{|S_L|}{|S|}G(S_L)+\\frac{|S_R|}{|S|}G(S_R)$$",
          "note": "父节点的 $G(S)$ 固定，最小化条件基尼指数等价于最大化不纯度下降量 $G(S)-G(S\\mid s)$。课件第 29–35 页给出划分准则。",
          "page": 28
        },
        {
          "title": "最小二乘回归树",
          "en": "Least Squares Regression Tree",
          "definition": "最小二乘回归树是以节点内平方误差和为划分依据、在各叶节点用常数预测连续目标值的回归树。",
          "body": [
            "设子节点 $U$ 非空，预测常数为 $a$。节点内平方误差为 $E_U(a)=\\sum_{i\\in U}(y_i-a)^2$。令导数 $2\\sum_{i\\in U}(a-y_i)=0$，解得最优常数为样本均值 $\\bar y_U$。",
            "对于每一个候选特征和阈值，分别计算左右子节点的目标均值，再求两侧残差平方和。选择总平方误差最小的划分，递归处理两个子节点，直至满足停止条件。"
          ],
          "formula": "$$s^*=\\arg\\min_s\\sum_{U\\in\\{S_L(s),S_R(s)\\}}\\sum_{i\\in U}(y_i-\\bar y_U)^2$$",
          "note": "这里用 $i\\in U$ 表示样本下标属于该子节点。平方误差和已经逐个计入样本，无需再乘节点的样本比例。",
          "page": 36
        },
        {
          "title": "决策树剪枝",
          "en": "Decision Tree Pruning",
          "definition": "决策树剪枝是通过限制分支的生成或将已生成的子树替换为叶节点来降低树的复杂度的方法。",
          "body": [
            "树的深度增加时，叶节点内的训练样本可能很少，模型容易拟合偶然波动。**预剪枝**在建树时设定停止条件，如限制节点的最小样本数或要求划分带来足够的误差下降。",
            "**后剪枝**先生成较大的树，再比较保留子树和将子树合并成一个叶节点的代价。若采用类别熵衡量误差，可将各叶节点的样本数与熵的乘积求和，再加上与叶节点数成正比的复杂度惩罚。"
          ],
          "formula": "$$J_\\lambda(T)=\\sum_{\\ell=1}^{|T|}N_\\ell H(S_\\ell)+\\lambda |T|$$",
          "note": "$|T|$ 表示叶节点数，$N_\\ell=|S_\\ell|$。$\\lambda\\ge 0$ 越大，对叶节点数的惩罚越强。可用交叉验证选择剪枝程度。",
          "page": 42
        },
        {
          "title": "线性可分性与几何间隔",
          "en": "Linear Separability and Geometric Margin",
          "definition": "二分类训练集的线性可分性是指存在一个超平面，使两类训练样本严格位于该超平面的两侧。",
          "body": [
            "令 $y_i\\in\\{-1,+1\\}$，分类得分为 $f(x)=w^\\top x+b$，其中 $w\\ne 0$。**决策超平面**由 $f(x)=0$ 定义，法向量为 $w$。样本的**函数间隔**为 $y_i f(x_i)$，其值为正表示分类正确。",
            "样本的**几何间隔**是带有分类正误符号的点到超平面的距离，即函数间隔除以法向量长度。训练集的几何间隔取各样本几何间隔的最小值。将 $w,b$ 同乘一个正数不会改变几何间隔。"
          ],
          "formula": "$$\\gamma=\\min_{1\\le i\\le N}\\frac{y_i(w^\\top x_i+b)}{\\|w\\|_2}$$",
          "note": "当最小函数间隔归一化为 1 时，最近样本到决策面的距离是 $1/\\|w\\|_2$，两个间隔边界 $f(x)=\\pm1$ 之间的距离是 $2/\\|w\\|_2$。",
          "page": 58
        },
        {
          "title": "硬间隔支持向量机",
          "en": "Hard-Margin Support Vector Machine (SVM)",
          "definition": "硬间隔支持向量机是在训练样本全部正确分类的约束下，选择使最小几何间隔最大的分离超平面的二分类模型。",
          "body": [
            "对于有限的线性可分训练集，可以等比例调整 $w,b$，使最小函数间隔为 1。这样，正类样本满足 $f(x_i)\\ge1$，负类样本满足 $f(x_i)\\le-1$，统一写为 $y_i f(x_i)\\ge1$。",
            "两个间隔边界之间的距离为 $2/\\|w\\|_2$，最大化这一距离等价于最小化 $\\|w\\|_2^2/2$。直接以权重和偏置为变量的约束优化问题称为**原问题**。"
          ],
          "formula": "$$\\min_{w,b}\\ \\frac12\\|w\\|_2^2\\quad\\text{s.t.}\\quad y_i(w^\\top x_i+b)\\ge1,\\quad i=1,\\ldots,N$$",
          "note": "这是一个带线性不等式约束的凸二次规划问题。训练集线性不可分时，硬间隔约束没有可行解。",
          "page": 63
        },
        {
          "title": "支持向量机的对偶问题",
          "en": "Lagrangian Dual of the SVM",
          "definition": "支持向量机的拉格朗日对偶问题以每个样本的约束乘子为变量，目标是最大化原问题最优值的一个下界。这个下界由拉格朗日函数对原变量取下确界得到。",
          "body": [
            "对硬间隔约束 $1-y_i f(x_i)\\le0$ 分别引入乘子 $\\alpha_i\\ge0$，得到拉格朗日函数 $L=\\tfrac12\\|w\\|_2^2+\\sum_i\\alpha_i[1-y_i(w^\\top x_i+b)]$。固定乘子，先对 $w,b$ 求下确界，再对乘子求最大值。",
            "令 $L$ 对 $w$ 和 $b$ 的偏导数为零，得到 $w=\\sum_i\\alpha_i y_i x_i$ 与 $\\sum_i\\alpha_i y_i=0$。将前式代回，保留后式为等式约束，得到只依赖样本内积的对偶问题。"
          ],
          "formula": "$$\\begin{aligned}\\max_{\\alpha}\\quad &\\sum_{i=1}^N\\alpha_i-\\frac12\\sum_{i,j=1}^N\\alpha_i\\alpha_j y_i y_j x_i^\\top x_j\\\\\\text{s.t.}\\quad &\\alpha_i\\ge 0,\\quad\\sum_{i=1}^N\\alpha_i y_i=0.\\end{aligned}$$",
          "note": "对线性可分的硬间隔问题，原问题和对偶问题的最优值相等。课件第 76–78 页也将对偶目标取负，写成等价的最小化问题。",
          "page": 70
        },
        {
          "title": "支持向量与互补松弛",
          "en": "Support Vectors and Complementary Slackness",
          "definition": "支持向量是在所求得的支持向量机对偶最优解中，对应拉格朗日乘子严格大于零的训练样本。",
          "body": [
            "**互补松弛条件**是卡鲁什–库恩–塔克条件（KKT 条件）的一部分。它要求每个不等式约束的乘子与该约束的松弛量之积等于零。对硬间隔模型，若 $y_i f(x_i)>1$，则该样本的乘子必为零。",
            "由 $w^*=\\sum_i\\alpha_i^*y_i x_i$ 可知，只有支持向量对权重的展开式有非零贡献。硬间隔模型中，任取一个支持向量 $x_s$ 都满足 $y_s f(x_s)=1$，因此 $b^*=y_s-(w^*)^\\top x_s$。"
          ],
          "formula": "$$\\alpha_i^*\\big[y_i((w^*)^\\top x_i+b^*)-1\\big]=0,\\qquad i=1,\\ldots,N$$",
          "note": "$\\alpha_i^*>0$ 推出约束取等号。若约束恰好取等号，仅凭互补松弛条件无法断定乘子严格大于零。",
          "page": 79
        },
        {
          "title": "软间隔支持向量机",
          "en": "Soft-Margin Support Vector Machine",
          "definition": "软间隔支持向量机是允许样本违反间隔约束，并在目标函数中惩罚违反程度的支持向量机。",
          "body": [
            "对每个训练样本引入非负的**松弛变量** $\\xi_i$，将约束放宽为 $y_i f(x_i)\\ge1-\\xi_i$。当惩罚系数 $C>0$ 且采用线性惩罚时，固定分类函数后，最优的 $\\xi_i$ 等于**合页损失** $\\max(0,1-y_i f(x_i))$。",
            "在最优解中，$\\xi_i=0$ 表示样本满足原间隔要求，$0<\\xi_i<1$ 表示分类正确但位于间隔内，$\\xi_i=1$ 表示恰在决策面上，$\\xi_i>1$ 表示被误分类。增大 $C$ 会提高违反间隔的代价。"
          ],
          "formula": "$$\\begin{aligned}\\min_{w,b,\\xi}\\quad &\\frac12\\|w\\|_2^2+C\\sum_{i=1}^N\\xi_i\\\\\\text{s.t.}\\quad &y_i(w^\\top x_i+b)\\ge1-\\xi_i,\\quad \\xi_i\\ge0.\\end{aligned}$$",
          "note": "线性惩罚对应的对偶约束为 $0\\le\\alpha_i\\le C$ 和 $\\sum_i\\alpha_i y_i=0$。若 $0<\\alpha_s<C$，可用 $y_s f(x_s)=1$ 计算偏置。",
          "page": 80
        },
        {
          "title": "核函数与核技巧",
          "en": "Kernel Function and Kernel Trick",
          "definition": "核函数是给定两个输入，返回它们在某个特征空间中经过同一映射后所得向量内积的函数。",
          "body": [
            "设 $\\phi$ 是从输入空间到特征空间的映射，则 $K(x,z)=\\langle\\phi(x),\\phi(z)\\rangle$。**核技巧**是把对偶问题和预测公式中的内积替换为核函数值，从而无需显式构造特征向量。特征空间的线性分类器在原输入空间中可以对应非线性决策边界。",
            "**线性核**为 $K(x,z)=x^\\top z$。**高斯径向基核**为 $K(x,z)=\\exp(-\\|x-z\\|_2^2/(2\\sigma^2))$，其中 $\\sigma>0$ 控制核函数随距离增大而衰减的速度。求出对偶最优解后，对各支持向量的核函数值加权求和并加上偏置，即得到分类得分。"
          ],
          "formula": "$$\\hat y(x)=\\operatorname{sign}\\!\\left(\\sum_{i:\\alpha_i^*>0}\\alpha_i^* y_i K(x_i,x)+b^*\\right)$$",
          "note": "对任意有限样本集，合法实值核函数得到的核矩阵 $G_{ij}=K(x_i,x_j)$ 应当对称且半正定。课件第 94–97 页列出常用核函数和分类公式。",
          "page": 91
        }
      ],
      "example": {
        "title": "设单个连续特征的 6 个观测值依次为 $1,2,3,4,5,6$，对应的类别标签为 $1,1,1,0,1,0$。以 $x\\le t$ 为左子节点，$x>t$ 为右子节点，按条件基尼指数求根节点的最优划分。",
        "steps": [
          "父节点有 4 个正类、2 个负类，基尼指数为 $1-(4/6)^2-(2/6)^2=4/9$。相邻不同观测值的中点依次为 $1.5,2.5,3.5,4.5,5.5$。",
          "对子节点中正、负类样本数为 $a,b$ 的情形，基尼指数为 $2ab/(a+b)^2$。当 $t=1.5$ 时左侧为纯节点，右侧有 3 正、2 负，条件基尼指数为 $(5/6)(12/25)=2/5$。当 $t=2.5$ 时右侧有 2 正、2 负，条件基尼指数为 $(4/6)(1/2)=1/3$。",
          "当 $t=3.5$ 时，左侧为 3 正、0 负，右侧为 1 正、2 负，条件基尼指数为 $(3/6)\\cdot0+(3/6)(4/9)=2/9$。",
          "当 $t=4.5$ 时，两侧分别为 3 正、1 负和 1 正、1 负，条件基尼指数为 $(4/6)(3/8)+(2/6)(1/2)=5/12$。当 $t=5.5$ 时，左侧为 4 正、1 负，右侧为纯节点，条件基尼指数为 $(5/6)(8/25)=4/15$。",
          "五个候选阈值中最小的条件基尼指数为 $2/9$，对应 $t^*=3.5$。本次划分使基尼指数下降 $4/9-2/9=2/9$。"
        ]
      },
      "pitfalls": [
        "ID3 选择信息增益最大的特征。CART 分类树选择条件基尼指数最小的二元划分，两个子节点的权重分别等于其样本占比。",
        "使用平方损失时，回归树叶节点的最优预测值为均值。计算两侧平方误差和时，须分别使用各自的均值。",
        "在硬间隔规范化条件下，点到决策超平面的最小距离为 $1/\\|w\\|_2$，两条间隔边界之间的距离为 $2/\\|w\\|_2$。在软间隔模型中，支持向量也可能被误分类。"
      ],
      "check": {
        "type": "简答",
        "q": "一维训练集中，负类样本为 $0,2$，正类样本为 $6,9$。求硬间隔支持向量机的支持向量、规范化得分函数和两条间隔边界之间的距离。",
        "a": "两类最近的样本为 $2$ 和 $6$，最大间隔分界点为它们的中点 $4$，这两个样本是支持向量。由 $2w+b=-1$ 和 $6w+b=1$，解得 $w=1/2$、$b=-2$。故 $f(x)=x/2-2$。其余两个样本的函数间隔分别为 $2$ 和 $5/2$，均大于 1。两条间隔边界之间的距离为 $2/|w|=4$。"
      },
      "title": "非参数模型",
      "stage": 3
    },
    {
      "id": 10,
      "lead": "泛化（Generalization）是学习算法根据有限的训练数据得到模型后，在同一分布的新样本上进行预测的能力。泛化理论研究训练误差与真实风险的关系，分类器集成则研究如何组合多个预测函数。",
      "tags": [
        "经验风险",
        "泛化误差",
        "偏差与方差",
        "集成学习"
      ],
      "sections": [
        {
          "title": "假设空间与经验风险",
          "en": "Hypothesis Space and Empirical Risk",
          "definition": "假设空间 $\\mathcal H$ 是学习算法可选择的预测函数的集合。经验风险是某个预测函数在给定训练集上的平均损失，也称训练误差。",
          "body": [
            "每个**假设** $h$ 都是从输入空间到输出空间的映射。损失函数 $\\ell$ 用一个非负数衡量一次预测的代价。分类任务常用零一损失 $\\ell(\\hat y,y)=\\mathbf 1\\{\\hat y\\ne y\\}$，预测错误时取 1，正确时取 0。此时经验风险就是训练集上的错误率。",
            "**经验风险最小化**（Empirical Risk Minimization，ERM）指在预先给定的 $\\mathcal H$ 中，选取使经验风险最小的假设 $\\hat h\\in\\arg\\min_{h\\in\\mathcal H}\\widehat E_{\\mathcal D}(h)$。下标 $\\mathcal D$ 表明训练集改变时，所选择的假设也可能改变。"
          ],
          "formula": "$$\\widehat E_{\\mathcal D}(h)=\\frac{1}{N}\\sum_{i=1}^N\\ell(h(x_i),y_i)$$",
          "note": "$x_i\\in\\mathbb R^D$ 是第 $i$ 个样本的特征向量，$y_i$ 是相应的真实标签。求和后除以样本总数 $N$，使每个样本具有相同权重。",
          "page": 4
        },
        {
          "title": "泛化误差与泛化间隙",
          "en": "Generalization Error and Generalization Gap",
          "definition": "泛化误差是固定预测函数在目标数据分布下的期望损失，也称真实风险。泛化间隙是它与训练误差之差。",
          "body": [
            "通常假设训练样本独立同分布，测试样本也来自同一分布且独立于训练过程。固定一个事先选定的 $h$，则 $\\mathbb E_{\\mathcal D}[\\widehat E_{\\mathcal D}(h)]=E(h)$。由训练集选出的 $\\hat h$ 与该训练集相关，不能直接套用这一等式。",
            "**测试误差**是模型在独立测试集上的平均损失，用于估计未知的泛化误差。有限测试集产生的估计有抽样波动。训练误差小而测试误差显著偏大是过拟合的常见表现。"
          ],
          "formula": "$$E(h)=\\mathbb E_{(x,y)\\sim p}[\\ell(h(x),y)],\\qquad g(h)=E(h)-\\widehat E_{\\mathcal D}(h)$$",
          "note": "$p$ 是输入与标签的联合分布。$E(h)$ 在整个总体上取平均，$\\widehat E_{\\mathcal D}(h)$ 仅在训练样本上取平均。",
          "page": 5
        },
        {
          "title": "一致收敛与泛化界",
          "en": "Uniform Convergence and Generalization Bounds",
          "definition": "一致收敛是指样本量增大时，假设空间中所有假设的经验风险与真实风险之间的最大绝对偏差依概率趋于零。",
          "body": [
            "设假设空间仅含 $K$ 个假设，损失在 $[0,1]$ 内。对固定假设应用霍夫丁不等式，再用并集上界控制任一假设超出误差限的概率，可得下式中的泛化界。它同时适用于所有候选假设，因此也适用于利用该训练集选出的模型。",
            "保持 $K$ 和置信度不变，界随 $N$ 的增加按 $1/\\sqrt N$ 缩小。假设空间无限时，不能直接代入 $K=\\infty$。二分类常用 **VC 维**衡量容量，即能被假设空间打散的最大样本集的大小。打散指该集合的每一种二元标注都能由某个假设实现。"
          ],
          "formula": "$$\\sup_{h\\in\\mathcal H}|E(h)-\\widehat E_{\\mathcal D}(h)|\\leq\\sqrt{\\frac{\\ln(2K/\\delta)}{2N}}$$",
          "note": "这里 $\\mathcal H$ 固定且只含 $K$ 个假设，损失取值在 $[0,1]$ 内。对独立同分布的训练集，上式以至少 $1-\\delta$ 的概率成立，其中 $0<\\delta<1$。",
          "page": 14
        },
        {
          "title": "贝叶斯分类器与贝叶斯误差",
          "en": "Bayes Classifier and Bayes Error",
          "definition": "贝叶斯误差是给定数据分布、可观测特征和损失函数时，所有可测预测函数所能取得的最小期望损失。达到该下界的分类规则称为贝叶斯分类器。",
          "body": [
            "在零一损失下，给定输入 $x$，若预测为类别 $c$，错误的条件概率是 $1-p(y=c\\mid x)$。因此，选择后验概率最大的类别能逐点最小化错误率。再按输入分布取期望，即得贝叶斯误差。",
            "当几乎每个输入都唯一确定标签时，$E_B=0$。存在类别重叠时，即使已知真实后验，最小错误率也可能大于零。贝叶斯误差能否由所用模型达到，取决于假设空间和学习结果。"
          ],
          "formula": "$$h_B(x)\\in\\arg\\max_c p(y=c\\mid x),\\qquad E_B=\\mathbb E_x\\!\\left[1-\\max_c p(y=c\\mid x)\\right]$$",
          "note": "这组公式适用于有限类别和零一损失。$h_B$ 是预测函数，$E_B$ 是其风险值。若误分类代价不对称，应比较各决策的条件期望损失。",
          "page": 23
        },
        {
          "title": "近似误差与估计误差",
          "en": "Approximation Error and Estimation Error",
          "definition": "近似误差是指定假设空间的最小真实风险与贝叶斯误差之差。估计误差是用有限样本学得的假设与该空间最优假设之间的真实风险之差。",
          "body": [
            "若 $\\mathcal H$ 包含贝叶斯最优规则，近似误差为零。扩大嵌套的假设空间不会增加近似误差，但在有限样本下可能增加估计难度。",
            "若所有假设的经验风险与真实风险之差的绝对值都不超过 $\\varepsilon$，则 $E(\\hat h)\\le\\widehat E_{\\mathcal D}(\\hat h)+\\varepsilon\\le\\widehat E_{\\mathcal D}(h^*)+\\varepsilon\\le E(h^*)+2\\varepsilon$。第二个不等式来自 ERM 的定义。"
          ],
          "formula": "$$E(\\hat h)-E_B=\\underbrace{E(h^*)-E_B}_{\\text{近似误差}}+\\underbrace{E(\\hat h)-E(h^*)}_{\\text{估计误差}}$$",
          "note": "假定最小值存在，$h^*\\in\\arg\\min_{h\\in\\mathcal H}E(h)$，$\\hat h$ 是经验风险最小化解。右侧两项非负，左侧称为超额风险。",
          "page": 26
        },
        {
          "title": "结构风险最小化与正则化",
          "en": "Structural Risk Minimization (SRM) and Regularization",
          "definition": "结构风险最小化按容量组织一组假设空间，在各空间的最小经验风险与复杂度上界之和中选择最小者。正则化通过约束或惩罚模型复杂度控制过拟合。",
          "body": [
            "在 $\\mathcal H_1\\subseteq\\mathcal H_2\\subseteq\\cdots$ 中，分别求得经验风险最小化解 $h_j$。结构风险最小化比较 $\\widehat E_{\\mathcal D}(h_j)+c(\\mathcal H_j,N)$，其中 $c$ 与假设空间容量、样本量及置信度有关。",
            "实际训练中常用参数范数代替难以计算的容量项。线性模型常取 $C(h)=\\|w\\|_2^2$ 或 $\\|w\\|_1$。前者惩罚较大的权重，后者有利于产生稀疏解。通过验证集或交叉验证选择 $\\lambda$。"
          ],
          "formula": "$$\\hat h_{\\lambda}\\in\\arg\\min_{h\\in\\mathcal H}\\left[\\widehat E_{\\mathcal D}(h)+\\lambda C(h)\\right]$$",
          "note": "上式为惩罚式正则化。$C(h)$ 衡量复杂度，$\\lambda\\ge0$ 为控制惩罚强度的超参数。$\\lambda=0$ 时恢复经验风险最小化。",
          "page": 28
        },
        {
          "title": "偏差、方差与均方误差",
          "en": "Bias, Variance and Mean Squared Error",
          "definition": "估计量的偏差是其抽样分布的期望与真实参数之差。方差是该估计量相对自身期望的平均平方偏离。",
          "body": [
            "固定数据生成分布和样本量，反复抽取训练集并计算估计值，就得到估计量的**抽样分布**。若 $\\mathbb E_{\\mathcal D}[\\hat\\theta]=\\theta^*$，称该估计量无偏。无偏性无法单独决定估计的精度。",
            "记 $m=\\mathbb E_{\\mathcal D}[\\hat\\theta]$，将误差写为 $(\\hat\\theta-m)+(m-\\theta^*)$。平方取期望时，交叉项因 $\\mathbb E[\\hat\\theta-m]=0$ 而消失。若研究对含噪声观测值的回归预测误差，还需计入条件噪声方差。"
          ],
          "formula": "$$\\mathbb E_{\\mathcal D}[(\\hat\\theta-\\theta^*)^2]=\\big(\\mathbb E_{\\mathcal D}[\\hat\\theta]-\\theta^*\\big)^2+\\operatorname{Var}_{\\mathcal D}(\\hat\\theta)$$",
          "note": "$\\theta^*$ 是固定的标量真值，$\\hat\\theta=\\hat\\theta(\\mathcal D)$ 随训练集变化。左侧是参数估计的均方误差，右侧第一项是偏差的平方。",
          "page": 37
        },
        {
          "title": "分类器集成与投票法",
          "en": "Classifier Ensembles and Voting",
          "definition": "分类器集成是将多个基分类器的输出按一定规则组合为最终类别预测的学习方法。基分类器指参与组合的单个分类模型。",
          "body": [
            "**硬投票**组合预测类别。**软投票**先加权平均各模型的类别概率，再选概率最大的类别。若使用积法则，则按各模型给出的同一类概率之积比较各类。",
            "**堆叠法**（Stacking）将各基模型的预测作为新特征，另行训练元分类器。通常用折外预测构造训练特征，即每条样本的预测由未用该样本训练的基模型给出，以减小训练信息泄漏。"
          ],
          "formula": "$$H(x)\\in\\arg\\max_c\\sum_{m=1}^{M}\\alpha_m\\,\\mathbf 1\\{h_m(x)=c\\}$$",
          "note": "$M$ 是分类器数，$\\alpha_m\\ge0$ 为投票权重。等权时选择得票最多的类别，平票需另定规则。",
          "page": 49
        },
        {
          "title": "自助聚合与随机森林",
          "en": "Bootstrap Aggregating (Bagging) and Random Forest",
          "definition": "自助聚合从训练集中有放回地重复抽样，分别拟合多个基学习器，再对预测取平均或投票。随机森林在自助抽样的基础上引入决策树节点划分时的随机特征选择。",
          "body": [
            "各轮训练互不依赖，可以并行执行。以回归平均为例，若各预测方差相同且互不相关，平均预测的方差是单个模型方差的 $1/M$。预测之间相关性越强，平均带来的方差下降通常越有限。",
            "随机森林在每个分裂节点随机选取部分特征，只在这一子集中寻找最优划分，目的是减小树之间的相关性。分类时可投票，回归时通常取各树预测的平均。"
          ],
          "formula": "$$\\Pr(x_i\\text{ 至少被抽到一次})=1-\\left(1-\\frac1N\\right)^N\\longrightarrow1-e^{-1}$$",
          "note": "每轮从 $N$ 个样本中等概率有放回抽取 $N$ 次。大样本下，平均约 $63.2\\%$ 的样本至少入选一次，其余为该轮的袋外样本。",
          "page": 64
        },
        {
          "title": "提升法与自适应提升",
          "en": "Boosting and Adaptive Boosting (AdaBoost)",
          "definition": "提升法顺序训练多个弱学习器，每轮根据已有模型的误差调整后续训练。AdaBoost 在二分类中通过调整样本权重和分类器权重实现这一过程。",
          "body": [
            "初始权重为 $D_1(i)=1/N$。第 $t$ 轮的加权错误率为 $\\varepsilon_t=\\sum_i D_t(i)\\mathbf 1\\{h_t(x_i)\\ne y_i\\}$。错误率越低，该轮分类器的权重 $\\alpha_t$ 越高。",
            "误分类样本满足 $y_i h_t(x_i)=-1$，其权重相对于正确分类样本增大。最终分类依据 $\\sum_t\\alpha_t h_t(x)$ 的符号。与可并行训练的 Bagging 相比，AdaBoost 的各轮训练彼此依赖。"
          ],
          "formula": "$$\\alpha_t=\\frac12\\ln\\frac{1-\\varepsilon_t}{\\varepsilon_t},\\qquad D_{t+1}(i)=\\frac{D_t(i)\\exp[-\\alpha_t y_i h_t(x_i)]}{Z_t}$$",
          "note": "$y_i,h_t(x_i)\\in\\{-1,1\\}$，$D_t(i)$ 是样本权重，$Z_t$ 使更新后的权重之和为 1。上式按 $0<\\varepsilon_t<1/2$ 的情形书写。",
          "page": 67
        }
      ],
      "example": {
        "title": "已知标量参数 $\\theta^*=3$。估计量 $\\hat\\theta$ 以相同概率取 2 或 6。求偏差、方差及均方误差。",
        "steps": [
          "计算期望 $m=(2+6)/2=4$，偏差为 $m-\\theta^*=1$。",
          "方差相对估计量自身的期望计算，$\\operatorname{Var}(\\hat\\theta)=[(2-4)^2+(6-4)^2]/2=4$。",
          "由均方误差分解，$\\operatorname{MSE}=1^2+4=5$。直接按真值计算也得到 $[(2-3)^2+(6-3)^2]/2=5$。"
        ]
      },
      "pitfalls": [
        "经验风险最小化保证 $\\widehat E_{\\mathcal D}(\\hat h)\\leq\\widehat E_{\\mathcal D}(h^*)$。对真实风险，按 $h^*$ 的定义有 $E(\\hat h)\\geq E(h^*)$。",
        "贝叶斯误差、近似误差和估计误差相加得到学习结果的真实风险。泛化间隙是另一个量，它使用训练误差作参照。",
        "偏差与方差是对重复抽样分布定义的量，无法直接从一次训练的误差读出。"
      ],
      "check": {
        "q": "设 $E_B=0.05$、$E(h^*)=0.08$、$E(\\hat h)=0.12$。近似误差与估计误差分别为多少？",
        "a": "近似误差为 $0.08-0.05=0.03$，估计误差为 $0.12-0.08=0.04$。两者之和是超额风险 $0.07$。",
        "type": "填空"
      },
      "title": "泛化理论与分类器集成",
      "stage": 3
    },
    {
      "id": 11,
      "lead": "聚类分析（Cluster Analysis）是依据样本之间的相似性或数据的分布结构，将无标签样本组织为若干簇的无监督学习方法。不同的相似性度量与聚类准则可能给出不同的划分。",
      "tags": [
        "层次聚类",
        "K-means",
        "密度聚类",
        "谱聚类"
      ],
      "sections": [
        {
          "title": "簇与划分聚类",
          "en": "Cluster and Partitional Clustering",
          "definition": "簇是一组按照给定准则具有较高内部相似性的样本。划分聚类将样本集分成若干个互不重叠的非空簇，使每个样本恰好归属一个簇。",
          "body": [
            "分类任务中的**类别**通常由外部标签预先给定，聚类中的簇则由数据和算法共同确定。将簇的编号重新排列不会改变划分。",
            "硬划分以外，**软聚类**允许一个样本对多个簇有不同的隶属程度。密度聚类还可把部分样本标为噪声，因此未必满足覆盖全体样本的要求。"
          ],
          "formula": "$$C_k\\ne\\varnothing,\\qquad \\bigcup_{k=1}^{K} C_k=\\{1,\\ldots,N\\},\\qquad C_i\\cap C_j=\\varnothing\\ (i\\ne j)$$",
          "note": "$C_k$ 表示第 $k$ 个簇包含的样本编号集合。$K$ 是簇数，$N$ 是样本总数。式中采用硬划分的约定。",
          "page": 5
        },
        {
          "title": "距离与相似性度量",
          "en": "Distance and Similarity Measures",
          "definition": "距离衡量样本之间的不相似程度，距离越小表示越接近。相似性度量通常约定数值越大表示越相似。",
          "body": [
            "数学上的距离具有非负性、同一性、对称性和三角不等式。不同特征的尺度会影响距离。如果各维的单位和分布差异很大，需要根据任务决定是否标准化。",
            "**余弦相似度**定义为 $\\cos(x,y)=x^\\top y/(\\|x\\|_2\\|y\\|_2)$，要求两个向量均非零。分别用正常数缩放两个向量不改变该值，因此它适合比较方向。"
          ],
          "formula": "$$d_r(x,y)=\\left(\\sum_{j=1}^{D}|x_j-y_j|^r\\right)^{1/r},\\qquad r\\geq1$$",
          "note": "这是闵可夫斯基距离。$x,y$ 是两个 $D$ 维向量，$r=1$ 时为曼哈顿距离，$r=2$ 时为欧氏距离。",
          "page": 8
        },
        {
          "title": "层次聚类与链接准则",
          "en": "Hierarchical Clustering and Linkage Criteria",
          "definition": "层次聚类通过逐步合并或分裂簇，建立由嵌套划分组成的树状结构。链接准则规定两个簇之间的距离或相似度。",
          "body": [
            "**凝聚式聚类**从每个样本单独成簇开始，反复合并距离最小的两个簇，并更新簇间距离。**分裂式聚类**从全体样本构成的一个簇开始，递归地分裂已有的簇。对树状图选择不同的截断位置可得到不同簇数。",
            "使用距离时，**单链接**取跨簇样本对距离的最小值，**全链接**取最大值，**组平均**取均值。使用相似度时，单链接和全链接分别取最大、最小相似度。单链接容易受连接两个簇的中间样本影响。"
          ],
          "formula": "$$d_{\\rm avg}(C_a,C_b)=\\frac{\\sum_{i\\in C_a}\\sum_{j\\in C_b}d(x_i,x_j)}{|C_a|\\,|C_b|}$$",
          "note": "上式为组平均法，分母是跨簇样本对的总数。若按相似度定义簇间关系，合并时选相似度最高的两个簇。",
          "page": 11
        },
        {
          "title": "K 均值聚类",
          "en": "K-means Clustering",
          "definition": "K 均值聚类以每个簇的算术平均向量为质心，交替更新样本所属的簇与各簇质心，使簇内平方误差和减小或保持不变。",
          "body": [
            "**分配步骤**固定质心，令 $c_i\\in\\arg\\min_k\\|x_i-\\mu_k\\|_2^2$。每个样本独立选择最近质心，因此该步骤不会增大目标函数。**更新步骤**固定划分，对每个 $\\mu_k$ 求导并令其为零，得到各非空簇所含样本的算术平均向量。",
            "当划分不再变化或质心位移低于阈值时停止。算法通常只能得到局部解。初始质心、异常值及特征尺度均可能影响结果。对于非凸簇或簇大小、密度相差很大的数据，最近质心划分可能不符合预期。"
          ],
          "formula": "$$J=\\sum_{k=1}^{K}\\sum_{i\\in C_k}\\|x_i-\\mu_k\\|_2^2,\\qquad \\mu_k=\\frac{1}{|C_k|}\\sum_{i\\in C_k}x_i$$",
          "note": "$K$ 需预先指定。$\\mu_k$ 是第 $k$ 个非空簇的质心，未必是原始样本。若出现空簇，需要另行初始化其质心。",
          "page": 28
        },
        {
          "title": "密度聚类与核心对象",
          "en": "Density-Based Spatial Clustering of Applications with Noise (DBSCAN)",
          "definition": "密度聚类根据局部邻域内的样本数识别高密度区域。DBSCAN 把邻域内其他样本数达到给定阈值的样本定义为核心对象。",
          "body": [
            "处于某个核心对象的邻域中、但自身不满足核心条件的样本称为**边界点**。既非核心对象也不在任何核心对象邻域中的样本称为**噪声点**。",
            "DBSCAN 无需预先指定簇数。固定 $\\gamma$ 时，增大 $\\varepsilon$ 会使更多样本满足核心条件，也可能将原本分离的簇连接起来。统一的邻域参数不易同时适应密度差异很大的簇。"
          ],
          "formula": "$$N_\\varepsilon(i)=\\{j\\ne i:d(x_i,x_j)\\leq\\varepsilon\\},\\qquad x_i\\text{ 为核心对象}\\iff|N_\\varepsilon(i)|\\geq\\gamma$$",
          "note": "$\\varepsilon$ 是邻域半径，$\\gamma$ 是其他样本数的下限。本课第 37 页不计样本自身。若采用计入自身的定义，相同条件对应 $\\mathrm{MinPts}=\\gamma+1$。",
          "page": 37
        },
        {
          "title": "密度可达与密度相连",
          "en": "Density Reachability and Density Connectivity",
          "definition": "若 $x_i$ 是核心对象且 $x_j$ 在其邻域内，则称 $x_j$ 从 $x_i$ 直接密度可达。经过有限次这样的转移可以到达的样本，称为从起点密度可达。",
          "body": [
            "**密度相连**是指存在一个共同起点，使两个样本均从该点密度可达。直接密度可达通常有方向性。核心对象可以到达相邻边界点，但边界点不能继续向外扩展。密度相连具有对称性。",
            "算法从未分配的核心对象出发，把所有密度可达的样本纳入同一簇。若一个边界点同时邻接两个分离的核心区域，它的归属可能受处理顺序影响。"
          ],
          "formula": "$$x_i\\sim_{\\rm conn}x_j\\iff\\exists\\,x_o:\\ x_o\\leadsto x_i\\ \\text{且}\\ x_o\\leadsto x_j$$",
          "note": "$\\leadsto$ 表示密度可达，允许长度为零的路径。$\\sim_{\\rm conn}$ 表示密度相连，即两点都可以从同一对象密度可达。",
          "page": 38
        },
        {
          "title": "密度峰值聚类",
          "en": "Clustering by Fast Search and Find of Density Peaks (CDP)",
          "definition": "密度峰值聚类同时依据样本的局部密度以及它到更高密度样本的最近距离来选择聚类中心。",
          "body": [
            "在以 $\\alpha_i$ 和 $\\beta_i$ 为坐标的决策图上，同时具有较大局部密度和较大距离的点是候选中心。前者表示局部样本集中，后者表示候选点与其他更高密度区域分离。",
            "选定中心后，按密度从高到低处理其余样本，把每个非中心点分配到距离最近且密度更高的样本所在的簇。出现并列最高密度时需明确中心或并列处理规则。"
          ],
          "formula": "$$\\alpha_i=\\sum_j\\mathbf 1\\{d_{ij}<d_c\\},\\qquad \\beta_i=\\min_{j:\\alpha_j>\\alpha_i}d_{ij}$$",
          "note": "$d_{ij}=d(x_i,x_j)$，$d_c$ 是截断距离。若不存在密度更高的样本，则按课件约定取 $\\beta_i=\\max_jd_{ij}$。",
          "page": 46
        },
        {
          "title": "邻接矩阵与度矩阵",
          "en": "Adjacency Matrix and Degree Matrix",
          "definition": "带权无向图的邻接矩阵 $A$ 记录顶点间的边权。顶点的加权度是与其相连的所有边的权重之和，度矩阵是以各顶点的度为对角元素的对角矩阵。",
          "body": [
            "每个样本对应一个顶点，样本相似度作为边权。对于无自环的无向图，$A_{ij}=A_{ji}$，无边时填零。每条边分别计入两个端点的度，因此总度等于所有边权之和的两倍。",
            "**行规范化**给出 $M_{ij}=A_{ij}/d_i$，各行之和为 1。**对称规范化**给出 $S=\\Delta^{-1/2}A\\Delta^{-1/2}$，即 $S_{ij}=A_{ij}/\\sqrt{d_i d_j}$。$S$ 为对称矩阵，行和通常不等于 1。"
          ],
          "formula": "$$d_i=\\sum_j A_{ij},\\qquad \\Delta=\\operatorname{diag}(d_1,\\ldots,d_N),\\qquad M=\\Delta^{-1}A$$",
          "note": "这里假定无自环、边权非负且各顶点度为正。课件第 55 页的规范邻接矩阵是 $M$。度矩阵也常记为 $D$。",
          "page": 53
        },
        {
          "title": "图拉普拉斯矩阵",
          "en": "Graph Laplacian",
          "definition": "图拉普拉斯矩阵定义为度矩阵减去邻接矩阵。对于非负权无向图，它是实对称半正定矩阵，能够刻画图上相邻顶点取值的差异。",
          "body": [
            "普通拉普拉斯矩阵 $L$ 的行和为零，因此全 1 向量是特征值 0 的特征向量。无向图中，零特征值的重数等于连通分量的个数。",
            "对任意实向量 $u$，$u^\\top Lu=\\tfrac12\\sum_{i,j}A_{ij}(u_i-u_j)^2\\geq0$。在边权较大的两个顶点上，取值差异越大，这个二次型的值越大。这一性质是谱聚类构造低维表示的依据。"
          ],
          "formula": "$$L=\\Delta-A,\\qquad L^s=I-\\Delta^{-1/2}A\\Delta^{-1/2},\\qquad L^a=I-\\Delta^{-1}A$$",
          "note": "$L^s$ 是规范对称拉普拉斯矩阵，$L^a$ 是规范非对称拉普拉斯矩阵。涉及度矩阵的负幂时，需假设各度为正或另作孤立点约定。",
          "page": 56
        },
        {
          "title": "图割与谱聚类",
          "en": "Graph Cuts and Spectral Clustering",
          "definition": "谱聚类利用图拉普拉斯矩阵的特征向量构造样本的新表示，再对这些表示聚类。图割衡量划分后分属不同集合的顶点之间的连接强度。",
          "body": [
            "只最小化跨簇边权总和容易产生极小的簇。引入分母可对簇的大小或体积加以约束。离散划分问题经连续松弛后，可转换为特征值问题。",
            "比例割使用 $L$ 最小的 $K$ 个特征值对应的单位正交特征向量，按列组成 $U\\in\\mathbb R^{N\\times K}$。取第 $i$ 行表示第 $i$ 个样本，在这 $N$ 个行向量上运行 K-means。规范割可使用 $L^s$，常在聚类前把各非零行归一化为单位长度。"
          ],
          "formula": "$$J_{\\rm RC}=\\sum_{k=1}^{K}\\frac{c(V_k,\\bar V_k)}{|V_k|},\\qquad J_{\\rm NC}=\\sum_{k=1}^{K}\\frac{c(V_k,\\bar V_k)}{\\operatorname{vol}(V_k)}$$",
          "note": "$c(V_k,\\bar V_k)$ 是连接集合 $V_k$ 及其补集的边权总和。比例割（Ratio Cut）用顶点数归一化，规范割（Normalized Cut）用集合内顶点的度之和归一化。",
          "page": 66
        },
        {
          "title": "聚类评价与纯度",
          "en": "Cluster Evaluation and Purity",
          "definition": "内部评价只利用样本和聚类结果衡量簇内紧密性与簇间分离程度。外部评价通过真实类别标签考察划分的一致程度。纯度是将每个簇指派给其中样本数最多的类别后，正确指派的样本比例。",
          "body": [
            "固定簇数和度量时，簇内平方误差和可作为内部评价指标。增加簇数通常会降低最优平方误差，因此不能仅凭其数值选择簇数。",
            "纯度同样偏向较细的划分。若每个样本独自成簇，纯度等于 1。还可考察给定簇编号后的类别条件熵，或用标准化互信息衡量簇与真实类别之间共享的信息。"
          ],
          "formula": "$$\\operatorname{Purity}=\\frac{1}{N}\\sum_{k=1}^{K}\\max_j|C_k\\cap L_j|$$",
          "note": "$C_k$ 是第 $k$ 个簇，$L_j$ 是真实类别为 $j$ 的样本集合。每个簇只计入其最大类别的样本数。",
          "page": 90
        }
      ],
      "example": {
        "title": "对一维样本 $1,2,4,8,10$ 进行 K-means 聚类。取 $K=2$，初始质心为 1 和 8。完成一次分配和更新，计算更新后的簇内平方误差和，并判断下一轮划分是否变化。",
        "steps": [
          "两个初始质心的中点为 $4.5$。按最近质心分配，第一簇包含数值 $1,2,4$，第二簇包含 $8,10$。",
          "更新质心得 $\\mu_1=(1+2+4)/3=7/3$，$\\mu_2=(8+10)/2=9$。",
          "第一簇的平方误差和为 $16/9+1/9+25/9=14/3$。第二簇为 $1+1=2$。总目标值为 $20/3$。",
          "更新后分界点为 $(7/3+9)/2=17/3$，仍在 4 与 8 之间。下一轮划分不变，质心也不再变化。"
        ]
      },
      "pitfalls": [
        "单链接在距离矩阵上取最小值，在相似度矩阵上取最大值。两种矩阵的比较方向相反。",
        "本课 DBSCAN 的邻域不含样本自身，密度阈值对应其他样本数。边界点不能作为继续扩展的起点。",
        "图矩阵要区分 $M_{ij}=A_{ij}/d_i$ 与 $S_{ij}=A_{ij}/\\sqrt{d_i d_j}$。题目只写规范邻接矩阵时，应明确所采用的约定。"
      ],
      "check": {
        "q": "已知 $A_{12}=3$、$d_1=6$、$d_2=12$ 且无自环。分别求课件中行规范邻接矩阵、对称规范邻接矩阵、普通拉普拉斯矩阵的第 $(1,2)$ 个元素。",
        "a": "$M_{12}=3/6=1/2$，$S_{12}=3/\\sqrt{72}=\\sqrt2/4$，$L_{12}=0-3=-3$。",
        "type": "填空"
      },
      "title": "聚类分析",
      "stage": 4
    },
    {
      "id": 12,
      "lead": "隐变量模型（Latent Variable Model）用联合分布描述观测变量与未观测变量。期望最大化算法（Expectation-Maximization，EM）利用隐变量的条件分布，将观测数据的最大似然估计转化为一系列加权优化问题。",
      "tags": [
        "隐变量",
        "期望最大化",
        "混合模型",
        "高斯混合模型"
      ],
      "sections": [
        {
          "title": "观测变量与隐变量",
          "en": "Observed and Latent Variables",
          "definition": "观测变量 $x$ 是数据中可以直接获得取值的随机变量。隐变量 $z$ 是模型中引入、但其取值未被直接观测的随机变量。二者的联合分布记作 $p(x,z;\\theta)$。",
          "body": [
            "记 $X=[x_1,\\ldots,x_N]^\\top$ 为观测样本矩阵，每行对应一个样本，$Z=(z_1,\\ldots,z_N)$ 为对应的隐变量集合。$(X,Z)$ 称为**完全数据**，实际可见的 $X$ 称为**观测数据**。",
            "在最大似然估计中，$\\theta$ 是控制分布的未知参数。估计参数时对未观测的随机变量 $Z$ 求和或积分，对参数 $\\theta$ 做优化。二者在计算中的角色不同。"
          ],
          "formula": "$$p(x;\\theta)=\\sum_zp(x,z;\\theta),\\qquad p(z\\mid x;\\theta)=\\frac{p(x,z;\\theta)}{p(x;\\theta)}$$",
          "note": "左式是对离散隐变量的边缘化。若 $z$ 连续，将求和换为积分。右式要求 $p(x;\\theta)>0$，给出观测 $x$ 后隐变量的后验分布。",
          "page": 5
        },
        {
          "title": "观测数据对数似然",
          "en": "Observed-Data Log-Likelihood",
          "definition": "观测数据对数似然是在观测值固定后，将其边缘分布的对数视为参数的函数。完全数据对数似然则是联合分布 $p(X,Z;\\theta)$ 的对数。",
          "body": [
            "独立性使不同样本的联合概率分解为乘积，取对数后成为外层求和。每个样本内部仍须对隐变量可能取值的联合概率求和。",
            "一般有 $\\log(a+b)\\ne\\log a+\\log b$。因此直接把不同隐变量取值对应的对数似然分开优化并不成立。EM 通过引入后验权重构造便于优化的目标函数。"
          ],
          "formula": "$$\\ell(\\theta)=\\log p(X;\\theta)=\\sum_{i=1}^N\\log\\left(\\sum_{k=1}^{K}p(x_i,z_i=k;\\theta)\\right)$$",
          "note": "这里假设各样本对独立同分布，且每个 $z_i$ 可取 $K$ 个离散值。最大似然估计的目标是使 $\\ell(\\theta)$ 最大。",
          "page": 7
        },
        {
          "title": "证据下界",
          "en": "Evidence Lower Bound (ELBO)",
          "definition": "证据下界是引入辅助分布 $q(Z)$ 后得到的观测数据对数似然的下界。它等于完全数据对数似然在 $q$ 下的期望加上 $q$ 的熵。",
          "body": [
            "由 $p(X,Z;\\theta)=p(X;\\theta)p(Z\\mid X;\\theta)$，观测数据对数似然与证据下界之差恰为 $D_{\\rm KL}(q(Z)\\|p(Z\\mid X;\\theta))$。KL 散度非负，因此下界成立。",
            "固定 $\\theta$ 后，令 $q(Z)=p(Z\\mid X;\\theta)$ 可使 KL 散度为零。此时下界与对数似然相等，这给出了 EM 算法中选择辅助分布的依据。"
          ],
          "formula": "$$\\mathcal F(q,\\theta)=\\mathbb E_{q}\\!\\left[\\log\\frac{p(X,Z;\\theta)}{q(Z)}\\right]\\leq \\log p(X;\\theta)$$",
          "note": "证据指观测数据的边缘概率或概率密度。$q$ 是定义在隐变量取值空间上的概率分布。以下假设相关概率和期望均有定义。",
          "page": 9
        },
        {
          "title": "EM 算法的期望步与 Q 函数",
          "en": "Expectation-Maximization (EM), E-Step and Q-Function",
          "definition": "期望最大化算法通过交替执行期望步与最大化步，迭代求解含隐变量模型的参数估计问题。期望步固定当前参数，计算隐变量的后验分布，并在该分布下计算完全数据对数似然的条件期望。这个关于候选参数的函数称为 Q 函数。",
          "body": [
            "当隐变量离散、各样本对相互独立时，Q 函数可以逐个样本计算。第 $i$ 个样本的贡献是 $\\sum_k p(z_i=k\\mid x_i;\\theta^{(t)})\\log p(x_i,z_i=k;\\theta)$。",
            "期望针对隐变量的整个后验分布。仅取最可能的隐变量值会得到硬分配近似，一般不等于上述条件期望。"
          ],
          "formula": "$$Q(\\theta\\mid\\theta^{(t)})=\\mathbb E_{Z\\sim p(Z\\mid X;\\theta^{(t)})}[\\log p(X,Z;\\theta)]$$",
          "note": "$\\theta^{(t)}$ 是第 $t$ 次迭代开始时的参数，决定后验权重。$\\theta$ 是下一步待优化的变量，仍保留在对数联合分布中。",
          "page": 14
        },
        {
          "title": "最大化步与似然单调性",
          "en": "Maximization Step (M-Step) and Likelihood Monotonicity",
          "definition": "最大化步保持期望步算出的后验分布不变，在参数可行域内求使 Q 函数最大的参数。",
          "body": [
            "记 $q_t=p(Z\\mid X;\\theta^{(t)})$。期望步使 $\\mathcal F(q_t,\\theta^{(t)})=\\ell(\\theta^{(t)})$。最大化步中 $q_t$ 的熵固定，故提高 Q 函数就会提高下界。新参数处的对数似然又不低于该下界。",
            "给定初始参数，交替执行两步，直到参数变化或对数似然增量足够小。似然单调不减不能保证达到全局最大值，不同初始化可能产生不同结果。"
          ],
          "formula": "$$\\theta^{(t+1)}\\in\\arg\\max_\\theta Q(\\theta\\mid\\theta^{(t)}),\\qquad \\ell(\\theta^{(t+1)})\\geq\\ell(\\theta^{(t)})$$",
          "note": "标准精确 EM 的观测数据对数似然单调不减。若改用最大后验估计，最大化目标需加上参数对数先验 $\\log p(\\theta)$，对应的单调性针对对数后验。",
          "page": 15
        },
        {
          "title": "有限混合模型与责任度",
          "en": "Finite Mixture Model and Responsibilities",
          "definition": "有限混合模型是由 $K$ 个分量分布按非负权重加权求和得到的概率模型。责任度是给定观测样本后，该样本由某一分量生成的后验概率。",
          "body": [
            "生成样本时先按权重选取分量，再从该分量采样。训练时仅观测到 $x_i$，因此利用贝叶斯公式反推其分量归属。每个样本对应的责任度之和为 1。",
            "将 $N_k=\\sum_i\\gamma_{ik}$ 称为分量 $k$ 的有效样本量。在约束 $\\sum_k\\pi_k=1$ 下最大化 $\\sum_k N_k\\log\\pi_k$，得到 $\\pi_k^{\\rm new}=N_k/N$。分量参数则分别通过责任度加权的最大似然估计更新。"
          ],
          "formula": "$$p(x)=\\sum_{k=1}^K\\pi_k p_k(x),\\qquad \\gamma_{ik}=\\frac{\\pi_k p_k(x_i)}{\\sum_{j=1}^K\\pi_jp_j(x_i)}$$",
          "note": "$\\pi_k=p(z=k)$ 是混合权重，$\\sum_k\\pi_k=1$。$p_k(x)=p(x\\mid z=k;\\theta_k)$ 是分量分布，$\\gamma_{ik}=p(z_i=k\\mid x_i)$ 在 E 步按当前参数计算。",
          "page": 27
        },
        {
          "title": "伯努利混合模型",
          "en": "Bernoulli Mixture Model",
          "definition": "伯努利混合模型以伯努利分布作为各分量。对单个二值观测，分量 $k$ 的条件分布为 $p_k(x)=\\theta_k^x(1-\\theta_k)^{1-x}$，其中 $x\\in\\{0,1\\}$。",
          "body": [
            "E 步按伯努利概率计算责任度。M 步中，涉及 $\\theta_k$ 的项为 $S_k\\log\\theta_k+(N_k-S_k)\\log(1-\\theta_k)$。当 $0<S_k<N_k$ 时，令导数为零即可得到加权成功率。若全为成功或失败，则检查边界解。",
            "若每个样本单独选择一次分量且仅记录一次二值结果，则 $p(x=1)=\\sum_k\\pi_k\\theta_k$。不同参数组合可能给出完全相同的观测分布，因此各分量参数无法从这些观测中唯一确定。"
          ],
          "formula": "$$N_k=\\sum_i\\gamma_{ik},\\qquad S_k=\\sum_i\\gamma_{ik}x_i,\\qquad \\theta_k^{\\rm new}=\\frac{S_k}{N_k}$$",
          "note": "$S_k$ 是第 $k$ 个分量的加权成功次数。这里假设 $N_k>0$。本节将课件的通用分量参数更新应用于第九次作业。",
          "page": 39
        },
        {
          "title": "高斯混合模型",
          "en": "Gaussian Mixture Model (GMM)",
          "definition": "高斯混合模型是以多元高斯分布为分量的有限混合模型。每个分量由均值向量 $\\mu_k$ 和协方差矩阵 $\\Sigma_k$ 描述。",
          "body": [
            "密度为 $p(x)=\\sum_k\\pi_k\\mathcal N(x;\\mu_k,\\Sigma_k)$。E 步使用各分量的高斯密度计算后验责任度，M 步更新混合权重、加权均值与加权协方差。若协方差固定为单位矩阵，则无须更新协方差。",
            "高斯混合模型允许软分配。固定各分量权重相等、协方差均为同一 $\\sigma^2 I$，再将责任度改成后验最大的分量取 1、其余取 0，分配与均值更新就对应于 K-means。保持软分配时，两种算法一般不同。"
          ],
          "formula": "$$\\mu_k^{\\rm new}=\\frac{\\sum_i\\gamma_{ik}x_i}{N_k},\\qquad \\Sigma_k^{\\rm new}=\\frac{\\sum_i\\gamma_{ik}(x_i-\\mu_k^{\\rm new})(x_i-\\mu_k^{\\rm new})^\\top}{N_k}$$",
          "note": "这里 $x_i,\\mu_k\\in\\mathbb R^D$，$\\Sigma_k$ 为 $D\\times D$ 矩阵。$\\gamma_{ik}$ 和 $N_k$ 均来自本轮 E 步。协方差的残差以更新后的均值为中心。",
          "page": 46
        },
        {
          "title": "概率潜语义分析",
          "en": "Probabilistic Latent Semantic Analysis (PLSA)",
          "definition": "概率潜语义分析是一种主题模型。它用文档的主题分布和主题的词分布，描述文档中各词项的出现概率。",
          "body": [
            "对给定文档，先按 $p(z\\mid d)$ 采样主题，再按 $p(w\\mid z)$ 采样词项。同一文档中的不同词项可以来自不同主题。",
            "E 步按 $p(w\\mid z=k)p(z=k\\mid d)$ 对各主题归一化，得到词项的主题后验。M 步用词频乘该后验得到期望计数，再分别按主题和文档归一化，更新两组概率参数。"
          ],
          "formula": "$$p(w\\mid d)=\\sum_{k=1}^Kp(w\\mid z=k)p(z=k\\mid d)$$",
          "note": "$d$ 表示文档，$w$ 表示词项，$z$ 表示该词项对应的隐含主题。模型假定在给定主题后，词项与文档条件独立。",
          "page": 61
        },
        {
          "title": "混合专家模型",
          "en": "Mixture of Experts (MoE)",
          "definition": "混合专家模型是一类条件混合模型。门控函数根据输入计算各专家的权重，专家模型给出各自的条件预测分布。",
          "body": [
            "给定输入后，门控概率决定各专家参与预测的程度。观测到目标 $y_i$ 之后，专家归属的后验概率还要考虑各专家为该目标给出的似然。",
            "采用 EM 训练概率型混合专家时，E 步将各项 $g_k(x_i)p_k(y_i\\mid x_i)$ 归一化得到责任度。M 步用这些责任度分别优化门控模型和专家模型。"
          ],
          "formula": "$$p(y\\mid x)=\\sum_{k=1}^K g_k(x)\\,p_k(y\\mid x),\\qquad \\sum_{k=1}^K g_k(x)=1$$",
          "note": "$g_k(x)=p(z=k\\mid x)\\geq0$ 是门控概率，$p_k(y\\mid x)$ 是第 $k$ 个专家的条件分布。一般混合模型的常数权重在此扩展为输入的函数。",
          "page": 80
        }
      ],
      "example": {
        "title": "给定独立二值观测 $(1,1,0)$，采用两个伯努利分量。初始混合权重均为 $1/2$，成功概率为 $3/4$、$1/4$。求一次 EM 迭代后的参数。",
        "steps": [
          "计算责任度。对每个 1，两分量的未归一化概率为 $3/8$、$1/8$，故责任度为 $(3/4,1/4)$。对 0，责任度为 $(1/4,3/4)$。",
          "按列求和得 $N_1=7/4$、$N_2=5/4$，和为样本数 3。仅对成功样本求和得 $S_1=3/2$、$S_2=1/2$。",
          "更新混合权重 $\\pi_1'=7/12$、$\\pi_2'=5/12$，更新成功概率 $\\theta_1'=6/7$、$\\theta_2'=2/5$。",
          "检验更新后的边缘成功率，$(7/12)(6/7)+(5/12)(2/5)=2/3$，等于样本成功频率。此结果不代表分量参数唯一。"
        ]
      },
      "pitfalls": [
        "E 步求完全数据对数似然的条件期望。后验分布由旧参数确定，待优化的参数保留在对数联合分布中。",
        "责任度按每个样本跨分量归一化。混合权重的分母是总样本数，分量均值的分母是该分量的有效样本量。",
        "EM 的似然单调性不保证参数估计唯一，也不保证避开局部最优或退化解。"
      ],
      "check": {
        "q": "说明标准 EM 算法中每一步固定的量，以及观测数据对数似然单调不减的原因。",
        "a": "E 步固定参数，令辅助分布等于隐变量后验，使下界等于当前对数似然。M 步固定辅助分布，最大化 Q 函数，使下界不减。新的对数似然不低于更新后的下界，因此也不低于原值。",
        "type": "简答"
      },
      "title": "隐变量模型与 EM 算法",
      "stage": 4
    },
    {
      "id": 13,
      "lead": "表示学习（Representation Learning）是从数据中学习特征变换的方法。给定输入，特征变换将其映射为一个向量。本讲研究如何选择训练目标，使表示保留预测或重构所需的信息，以及如何用隐变量模型描述数据的生成过程。",
      "tags": [
        "表示学习",
        "主成分分析",
        "概率主成分分析",
        "自编码器",
        "变分自编码器"
      ],
      "sections": [
        {
          "title": "表示与编码器",
          "en": "Representation and Encoder",
          "definition": "表示是用来刻画输入对象的一组特征。编码器是把输入映射为特征表示的函数。",
          "body": [
            "输入向量的每个分量称为一个原始特征。编码器可以对若干原始特征进行线性或非线性组合，得到新的特征。给定训练目标后，通过优化参数 $\\theta$ 确定这一变换。",
            "表示的评价依据取决于学习任务。用于数据压缩时，通常在固定表示维数下比较重构误差。用于分类时，可固定编码器，用表示向量训练分类器，在独立测试集上评价分类性能。"
          ],
          "formula": "$$f_\\theta:\\mathcal X\\to\\mathcal Z,\\qquad z=f_\\theta(x)$$",
          "note": "$\\mathcal X$ 为输入空间，$\\mathcal Z$ 为表示空间，$\\theta$ 为编码器参数。若 $x\\in\\mathbb R^D$、$z\\in\\mathbb R^K$ 且 $K<D$，这一变换实现了降维。",
          "page": 7
        },
        {
          "title": "监督、无监督与自监督表示学习",
          "en": "Supervised, Unsupervised and Self-Supervised Representation Learning",
          "definition": "监督表示学习利用外部给定的标签学习特征变换。无监督表示学习从未标注样本的分布或结构中学习特征变换。自监督表示学习从数据本身构造预测目标来训练编码器。",
          "body": [
            "在监督学习中，$u_n=x_n$，$t_n=y_n$。训练神经网络时，预测损失同时决定输出层及隐层的参数。训练结束后，指定隐层的输出可以作为其他预测模型的输入。",
            "在无监督学习中，可直接以最大化投影方差或最小化重构误差为目标。自监督学习也不要求外部标签。例如，**掩码预测**将序列中若干位置的内容隐去，以剩余部分为输入、原内容为目标。**对比学习**可将同一样本的两种变换作为正样本对，将不同样本的变换作为负样本对，学习区分这两类配对。"
          ],
          "formula": "$$\\min_{\\theta,\\psi}\\frac1N\\sum_{n=1}^N\\ell\\big(g_\\psi(f_\\theta(u_n)),t_n\\big)$$",
          "note": "上式适用于监督预测和自监督预测。$u_n$ 为模型输入，$t_n$ 为预测目标，$g_\\psi$ 为预测函数，$\\ell$ 为损失函数。",
          "page": 9
        },
        {
          "title": "主成分分析",
          "en": "Principal Component Analysis (PCA)",
          "definition": "主成分分析是依次选取相互正交的单位向量，使中心化数据在各方向上的投影方差依次达到相应约束下最大值的线性降维方法。",
          "body": [
            "**中心化**指从每个样本中减去样本均值。沿单位向量 $w$ 投影得到标量 $w^\\top(x_n-\\bar x)$。这些标量的均值为零，故投影方差等于其平方的平均值，展开即得 $w^\\top\\Sigma w$。",
            "引入拉格朗日乘子 $\\lambda$，对 $w^\\top\\Sigma w+\\lambda(1-w^\\top w)$ 求导并令导数为零，得 $\\Sigma w=\\lambda w$。左乘 $w^\\top$ 得投影方差为 $\\lambda$，故第一主成分方向取最大特征值对应的单位特征向量。"
          ],
          "formula": "$$w_1\\in\\arg\\max_{w^\\top w=1}w^\\top\\Sigma w,\\qquad \\Sigma=\\frac1N\\sum_{n=1}^N(x_n-\\bar x)(x_n-\\bar x)^\\top$$",
          "note": "$\\bar x=N^{-1}\\sum_n x_n$ 为样本均值，$\\Sigma$ 为按 $1/N$ 归一化的经验协方差矩阵。单位长度约束排除了任意放大投影值的情形。",
          "page": 14
        },
        {
          "title": "主成分得分与方差贡献率",
          "en": "Principal Component Scores and Explained Variance Ratio",
          "definition": "主成分得分是中心化样本在主成分方向上的投影坐标。方差贡献率是对应主成分的方差占全部原始特征方差之和的比例。",
          "body": [
            "协方差矩阵是实对称半正定矩阵，存在一组相互正交的单位特征向量。按特征值 $\\lambda_1\\ge\\cdots\\ge\\lambda_D\\ge0$ 排列，依次选取前 $K$ 个向量作为投影方向。",
            "得分向量的协方差矩阵为 $W^\\top\\Sigma W=\\operatorname{diag}(\\lambda_1,\\ldots,\\lambda_K)$，所以不同主成分之间不相关。给定累计贡献率阈值，可选择使 $\\eta_K$ 达到阈值的最小 $K$。"
          ],
          "formula": "$$z=W^\\top(x-\\bar x),\\qquad \\eta_K=\\frac{\\sum_{j=1}^K\\lambda_j}{\\sum_{j=1}^D\\lambda_j}$$",
          "note": "$W=[w_1,\\ldots,w_K]$，满足 $W^\\top W=I_K$。$\\eta_K$ 为前 $K$ 个主成分的累计方差贡献率，要求总方差大于零。",
          "page": 21
        },
        {
          "title": "正交投影与重构误差",
          "en": "Orthogonal Projection and Reconstruction Error",
          "definition": "正交投影是将一个向量映射到指定子空间中距它最近的向量的变换。均方重构误差是所有样本与其重构结果之间欧氏距离平方的平均值。",
          "body": [
            "若 $W$ 的列向量构成一组标准正交基，则 $WW^\\top$ 是相应子空间的正交投影矩阵。先将中心化样本投影，再加回均值，得到 $\\hat x_n=\\bar x+WW^\\top(x_n-\\bar x)$。",
            "投影向量与残差向量正交，由勾股定理，中心化样本的平方长度等于投影平方长度与残差平方长度之和。对所有样本取平均，总方差固定，因此最大化保留的方差等价于最小化均方重构误差。"
          ],
          "formula": "$$\\frac1N\\sum_{n=1}^N\\|x_n-\\hat x_n\\|_2^2=\\operatorname{tr}(\\Sigma)-\\operatorname{tr}(W^\\top\\Sigma W)$$",
          "note": "$\\operatorname{tr}$ 表示矩阵的迹，即主对角元素之和。取前 $K$ 个主成分方向时，误差达到最小值 $\\sum_{j=K+1}^D\\lambda_j$。",
          "page": 31
        },
        {
          "title": "奇异值分解与主成分方向",
          "en": "Singular Value Decomposition (SVD) and Principal Axes",
          "definition": "奇异值分解是将实矩阵表示为左正交矩阵、对角元素非负的矩形对角矩阵与右正交矩阵的转置之积的矩阵分解。",
          "body": [
            "由于 $L^\\top L=I_N$，将奇异值分解代入协方差矩阵，可知 $R$ 的列向量是主成分方向。对奇异值 $s_j$，相应的协方差特征值为 $s_j^2/N$。",
            "**截断奇异值分解**保留最大的 $K$ 个奇异值及对应的左右奇异向量。对中心化数据，这给出了秩不超过 $K$ 的最小平方误差矩阵近似，可直接用于计算 PCA 重构结果。"
          ],
          "formula": "$$X_c=LSR^\\top,\\qquad \\Sigma=\\frac1N X_c^\\top X_c=R\\frac{S^\\top S}{N}R^\\top$$",
          "note": "$X_c\\in\\mathbb R^{N\\times D}$ 的第 $n$ 行为 $(x_n-\\bar x)^\\top$。$S$ 的非负对角元素称为奇异值，按降序排列。",
          "page": 39
        },
        {
          "title": "概率主成分分析",
          "en": "Probabilistic Principal Component Analysis (PPCA)",
          "definition": "概率主成分分析是以低维高斯隐变量的线性变换加上独立的各向同性高斯噪声来描述观测数据的生成模型。",
          "body": [
            "由 $z$ 与 $\\varepsilon$ 独立，边缘分布为 $x\\sim\\mathcal N(\\mu,WW^\\top+\\sigma^2I_D)$。估计出参数后，独立抽取 $z$ 和 $\\varepsilon$，代入生成方程即可得到新样本。",
            "给定观测 $x$，可用后验均值 $(W^\\top W+\\sigma^2I_K)^{-1}W^\\top(x-\\mu)$ 作为表示。在非退化的最大似然解处，载荷矩阵的列空间与 PCA 的主子空间一致，但其各列一般不具有单位长度。"
          ],
          "formula": "$$z\\sim\\mathcal N(0,I_K),\\quad x=\\mu+Wz+\\varepsilon,\\quad\\varepsilon\\sim\\mathcal N(0,\\sigma^2I_D)$$",
          "note": "$W\\in\\mathbb R^{D\\times K}$ 为载荷矩阵，$\\mu$ 为观测均值。各向同性指噪声在任何单位方向上的方差均为 $\\sigma^2$。",
          "page": 40
        },
        {
          "title": "自编码器与去噪自编码器",
          "en": "Autoencoder (AE) and Denoising Autoencoder (DAE)",
          "definition": "自编码器是由编码器和解码器组成、以重构输入为训练目标的模型。去噪自编码器以受扰动的样本为输入，以对应的原始样本为重构目标。",
          "body": [
            "若输入已中心化，编码器为 $W^\\top x$，解码器为 $Wz$，且 $W^\\top W=I_K$，则最小化平方重构误差与 PCA 的优化目标相同。非线性编码器与解码器可表示更一般的变换。",
            "若对表示维度和模型能力不加限制，模型可能学到恒等映射。限制隐层维数可以约束可传递的信息。引入随机扰动则要求模型从受扰动的输入中估计原始数据。"
          ],
          "formula": "$$\\min_{\\phi,\\theta}\\frac1N\\sum_{n=1}^N\\|x_n-g_\\theta(f_\\phi(\\tilde x_n))\\|_2^2$$",
          "note": "$f_\\phi$ 是编码器，$g_\\theta$ 是从表示空间映射回输入空间的解码器。普通自编码器取 $\\tilde x_n=x_n$，去噪自编码器对随机扰动求期望或采样近似。",
          "page": 59
        },
        {
          "title": "变分自编码器与证据下界",
          "en": "Variational Autoencoder (VAE) and Evidence Lower Bound (ELBO)",
          "definition": "变分自编码器是用神经网络分别参数化隐变量的近似后验分布与观测的条件分布，并通过最大化观测对数似然下界进行训练的生成模型。",
          "body": [
            "给定先验 $p(z)$ 和解码器 $p_\\theta(x\\mid z)$，观测的边缘似然为 $p_\\theta(x)=\\int p_\\theta(x\\mid z)p(z)\\,dz$。该积分通常难以直接计算，因此引入编码器给出的分布 $q_\\phi(z\\mid x)$ 来近似真实后验。",
            "记**证据下界**为 $\\mathcal L(x)$。它与 $\\log p_\\theta(x)$ 的差满足 $\\log p_\\theta(x)-\\mathcal L(x)=D_{\\mathrm{KL}}(q_\\phi(z\\mid x)\\|p_\\theta(z\\mid x))\\ge0$。生成数据时先从先验抽取 $z$，再按解码器给出的条件分布抽取 $x$。"
          ],
          "formula": "$$\\mathcal L(x)=\\mathbb E_{q_\\phi(z\\mid x)}[\\log p_\\theta(x\\mid z)]-D_{\\mathrm{KL}}\\big(q_\\phi(z\\mid x)\\,\\|\\,p(z)\\big)$$",
          "note": "第一项是期望重构对数似然，第二项是近似后验与先验之间的 KL 散度。训练时最大化 $\\mathcal L(x)$，或等价地最小化其相反数。",
          "page": 72
        },
        {
          "title": "重参数化技巧",
          "en": "Reparameterization Trick",
          "definition": "重参数化技巧是把依赖模型参数的随机变量表示为参数与独立基础噪声的可微函数，从而估计期望对参数的梯度的方法。",
          "body": [
            "设编码器给出的近似后验是对角协方差高斯分布，均值向量为 $\\mu_\\phi(x)$，各维方差为 $\\sigma_{\\phi,j}^2(x)$。按下式变换标准高斯噪声，所得 $z$ 服从这一近似后验。",
            "第十次作业考查采样步骤的求导。对一次给定的噪声样本，$\\partial z_j/\\partial\\mu_j=1$，$\\partial z_j/\\partial\\sigma_j=\\varepsilon_j$。借助链式法则，重构项的梯度可经 $z$ 传递至编码器参数 $\\phi$。在可交换求导与期望的条件下，对多次采样的梯度取平均可估计期望梯度。"
          ],
          "formula": "$$z=\\mu_\\phi(x)+\\sigma_\\phi(x)\\odot\\varepsilon,\\qquad\\varepsilon\\sim\\mathcal N(0,I_K)$$",
          "note": "$\\odot$ 表示逐元素相乘。$\\sigma_\\phi(x)$ 是标准差向量。若网络输出对数方差 $v$，则标准差为 $\\exp(v/2)$。",
          "page": 81
        }
      ],
      "example": {
        "title": "给定四个样本 $(2,0)^\\top$、$(-2,0)^\\top$、$(0,1)^\\top$、$(0,-1)^\\top$。用 PCA 降至一维，求投影坐标、方差贡献率和均方重构误差。协方差按 $1/N$ 归一化。",
        "steps": [
          "计算均值。两维的样本和均为零，故 $\\bar x=(0,0)^\\top$，中心化后各样本保持不变。",
          "计算协方差。两维平方和分别为 $8$ 和 $2$，交叉乘积之和为 $0$。除以 $4$ 得 $\\Sigma=\\operatorname{diag}(2,1/2)$。",
          "选取主成分。最大特征值为 $2$，取对应单位特征向量 $w_1=(1,0)^\\top$。按题中顺序，投影坐标为 $2,-2,0,0$，方差贡献率为 $2/(2+1/2)=80\\%$。",
          "逐点重构。前两个样本的重构结果等于原样本，后两个样本均重构为零向量。均方重构误差为 $(0+0+1+1)/4=1/2$，等于舍弃的特征值。"
        ]
      },
      "pitfalls": [
        "中心化只减去各维均值。若各维量纲差异显著，可进一步除以各维非零标准差，此时主成分方向可能改变。",
        "主成分得分两两不相关，一般不能推出相互独立。主成分方向的正负号不影响重构结果。",
        "VAE 生成新样本时从先验 $p(z)$ 采样，重构给定样本时通常从近似后验 $q_\\phi(z\\mid x)$ 采样。"
      ],
      "check": {
        "q": "一维高斯近似后验的均值为 $2$、方差为 $9$。给定标准正态噪声样本 $\\varepsilon=-0.5$，求重参数化后的 $z$ 及其对标准差的偏导数。",
        "a": "标准差 $\\sigma=\\sqrt{9}=3$，故 $z=2+3(-0.5)=0.5$。给定这次噪声样本，$\\partial z/\\partial\\sigma=\\varepsilon=-0.5$。",
        "type": "填空"
      },
      "title": "表示学习",
      "stage": 5
    },
    {
      "id": 14,
      "lead": "强化学习（Reinforcement Learning，RL）是智能体通过与环境交互，利用获得的奖励学习决策策略的方法。智能体的动作既影响当前奖励，又影响后续状态。本讲研究如何评价给定策略，以及如何在环境规律已知或未知时寻找使期望累积回报最大的策略。",
      "tags": [
        "马尔可夫决策过程",
        "策略评估",
        "贝尔曼方程",
        "时序差分学习",
        "策略梯度"
      ],
      "sections": [
        {
          "title": "马尔可夫决策过程",
          "en": "Markov Decision Process (MDP)",
          "definition": "马尔可夫决策过程是一类序贯决策模型。给定当前状态和动作后，下一状态与即时奖励的条件分布不再依赖过去的状态、动作和奖励，这一性质称为马尔可夫性。",
          "body": [
            "**智能体**是选择动作的决策主体，**环境**是根据当前状态与动作产生奖励并转移状态的系统。初始状态 $S_0$ 服从 $\\rho$。在时刻 $t$，智能体观测状态 $S_t$，选择动作 $A_t$，随后得到即时奖励 $R_t$ 和下一状态 $S_{t+1}$。",
            "记 $\\mathcal P(s'\\mid s,a)=\\Pr(S_{t+1}=s'\\mid S_t=s,A_t=a)$，$r(s,a)=\\mathbb E[R_t\\mid S_t=s,A_t=a]$。前者给出转移到各个状态的概率，后者是该状态动作对的期望即时奖励。以下假设状态和动作集合有限，环境规律不随时间变化。"
          ],
          "formula": "$$\\mathcal M=(\\mathcal S,\\mathcal A,\\mathcal P,\\mathcal R,\\rho,\\gamma)$$",
          "note": "$\\mathcal S$ 是状态空间，$\\mathcal A$ 是动作空间，$\\mathcal P$ 是状态转移规律，$\\mathcal R$ 是奖励规律，$\\rho$ 是初始状态分布，$\\gamma$ 是折扣因子。",
          "page": 8
        },
        {
          "title": "策略、轨迹与回报",
          "en": "Policy, Trajectory and Return",
          "definition": "策略是根据状态选择动作的规则。轨迹是按时间顺序记录的状态、动作和奖励序列。回报是从指定时刻起各步即时奖励的累积值。",
          "body": [
            "**确定性策略**为每个状态指定一个动作 $a=\\pi(s)$。**随机策略**给出各动作的条件概率 $\\pi(a\\mid s)$，满足 $\\sum_a\\pi(a\\mid s)=1$。这里考虑只依赖当前状态、规则不随时间变化的策略。",
            "从初始状态到终止状态的一条完整有限轨迹称为**回合**。若交互无限持续，令 $T=\\infty$，将回报定义为无穷级数。在奖励有界且 $0\\le\\gamma<1$ 时，该级数绝对收敛。以下价值方程采用这一无限时域设定。"
          ],
          "formula": "$$G_t=\\sum_{k=0}^{T-t-1}\\gamma^k R_{t+k}=R_t+\\gamma G_{t+1},\\qquad G_T=0$$",
          "note": "$G_t$ 是折扣回报，$T$ 为终止时刻。当 $0<\\gamma<1$ 时，距离当前越远的奖励权重越小。有限回合中令 $\\gamma=1$ 即得未折扣回报。",
          "page": 13
        },
        {
          "title": "状态价值、动作价值与优势函数",
          "en": "State Value, Action Value and Advantage Function",
          "definition": "状态价值是从给定状态出发执行指定策略所得回报的期望。动作价值是从给定状态先执行指定动作、此后遵循该策略所得回报的期望。优势函数等于该动作价值与该状态价值之差。",
          "body": [
            "形式上，$V^\\pi(s)=\\mathbb E_\\pi[G_t\\mid S_t=s]$，$Q^\\pi(s,a)=\\mathbb E_\\pi[G_t\\mid S_t=s,A_t=a]$。后一式约定第一个动作由外部指定，后续动作按 $\\pi$ 选择。",
            "按首个动作分类，利用全期望公式即可将 $V^\\pi(s)$ 表示为各个 $Q^\\pi(s,a)$ 的加权平均。将这一关系代入优势函数的定义，有 $\\sum_a\\pi(a\\mid s)A^\\pi(s,a)=0$。"
          ],
          "formula": "$$V^\\pi(s)=\\sum_a\\pi(a\\mid s)Q^\\pi(s,a),\\qquad A^\\pi(s,a)=Q^\\pi(s,a)-V^\\pi(s)$$",
          "note": "$A^\\pi(s,a)>0$ 表示先选动作 $a$ 再遵循策略 $\\pi$ 的期望回报，高于从当前时刻就遵循 $\\pi$ 的期望回报。",
          "page": 18
        },
        {
          "title": "策略评估、规划与强化学习",
          "en": "Policy Evaluation, Planning and Reinforcement Learning (RL)",
          "definition": "策略评估是计算或估计给定策略的价值函数。规划是利用已知环境模型求解决策问题。强化学习则利用交互数据学习价值函数或策略，本讲主要讨论环境模型未知的情形。",
          "body": [
            "评估时固定策略 $\\pi$，计算结果是 $V^\\pi$ 或 $Q^\\pi$。**策略优化**则要在候选策略中寻找期望回报最大的策略。当转移概率和奖励规律已知时，可通过规划反复进行评估和改进。",
            "当环境模型未知时，可直接根据样本估计价值函数或更新策略，也可先估计环境模型再规划。因而，策略评估既可以作为规划的一个步骤，也可以用交互数据完成。"
          ],
          "formula": "$$V^*(s)=\\max_\\pi V^\\pi(s),\\qquad V^{\\pi^*}(s)=V^*(s)\\quad(\\forall s\\in\\mathcal S)$$",
          "note": "$V^*$ 为最优状态价值函数。若一个策略 $\\pi^*$ 在所有状态均达到最优价值，则称它为最优策略。",
          "page": 23
        },
        {
          "title": "贝尔曼期望方程",
          "en": "Bellman Expectation Equation",
          "definition": "贝尔曼期望方程是固定策略的价值函数所满足的递推等式。它把当前状态的价值表示为即时奖励与折扣后下一状态价值之和的条件期望。",
          "body": [
            "将 $G_t=R_t+\\gamma G_{t+1}$ 代入动作价值的定义。由于马尔可夫性，在给定下一状态 $s'$ 后，继续执行 $\\pi$ 的期望回报为 $V^\\pi(s')$。再对当前动作求平均，即得贝尔曼期望方程。",
            "**迭代策略评估**从任意初始估计 $V_0$ 出发，把下式右侧的 $V^\\pi$ 换成 $V_k$，得到下一轮的 $V_{k+1}$。在有限状态、奖励有界及 $\\gamma<1$ 的条件下，反复更新收敛到唯一解 $V^\\pi$。"
          ],
          "formula": "$$V^\\pi(s)=\\sum_a\\pi(a\\mid s)\\left[r(s,a)+\\gamma\\sum_{s'}\\mathcal P(s'\\mid s,a)V^\\pi(s')\\right]$$",
          "note": "方括号中的量为 $Q^\\pi(s,a)$。内层求和对下一状态取期望，外层求和对策略指定的动作分布取期望。",
          "page": 26
        },
        {
          "title": "贝尔曼最优方程与动态规划",
          "en": "Bellman Optimality Equation and Dynamic Programming",
          "definition": "贝尔曼最优方程是最优价值函数满足的递推等式。一个状态的最优价值等于在该状态选择各个可行动作、此后均执行最优策略时所能取得的最大期望回报。",
          "body": [
            "**策略迭代**交替进行策略评估与策略改进。先求当前策略的 $V^\\pi$，再利用 $V^\\pi$ 计算每个动作的 $Q^\\pi(s,a)$，选择使其达到最大值的动作。若当前动作已最优则保留原动作，直至策略不再改变。",
            "**值迭代**直接使用最优方程更新价值估计。将下式右侧的 $V^*$ 换成 $V_k$，对每个状态计算最大值作为 $V_{k+1}(s)$。在有限折扣模型中迭代收敛至 $V^*$，随后可按最大动作价值确定策略。"
          ],
          "formula": "$$V^*(s)=\\max_a\\left[r(s,a)+\\gamma\\sum_{s'}\\mathcal P(s'\\mid s,a)V^*(s')\\right]$$",
          "note": "方括号中为最优动作价值 $Q^*(s,a)$。对每个状态选择一个使该值最大的动作，即可构造确定性最优策略。",
          "page": 35
        },
        {
          "title": "基于模型与无模型强化学习",
          "en": "Model-Based and Model-Free Reinforcement Learning",
          "definition": "基于模型的强化学习使用环境转移和奖励模型来预测动作后果并改进决策。无模型强化学习从交互样本直接估计价值函数或优化策略，无需显式建立环境模型。",
          "body": [
            "在有限环境中，可用转移的相对频率估计转移概率，用样本平均奖励估计期望奖励。再将这些估计代入贝尔曼方程进行规划，这是基于模型的方法。",
            "无模型方法中，**基于价值的方法**学习动作价值函数，并据此选择动作。**基于策略的方法**直接给策略设置参数，以期望回报为目标更新这些参数。两种方法也可以结合使用。"
          ],
          "formula": "$$\\hat{\\mathcal P}(s'\\mid s,a)=\\frac{N(s,a,s')}{N(s,a)},\\qquad \\hat r(s,a)=\\frac{\\sum_{t:S_t=s,\\,A_t=a}R_t}{N(s,a)}$$",
          "note": "$N(s,a)$ 是样本中状态动作对 $(s,a)$ 的出现次数，$N(s,a,s')$ 是其中转移至 $s'$ 的次数。上述估计要求 $N(s,a)>0$。",
          "page": 43
        },
        {
          "title": "蒙特卡洛方法与时序差分学习",
          "en": "Monte Carlo (MC) and Temporal Difference (TD) Learning",
          "definition": "蒙特卡洛方法用完整采样回报估计价值。时序差分学习将观测奖励与后续状态的已有价值估计组合成更新目标，并用目标与当前估计的差修正价值。",
          "body": [
            "在有限回合中，蒙特卡洛方法需等到回合结束，才能得到从访问某个状态起的完整回报。首次访问法对每个回合中首次访问该状态后的回报取样本平均。",
            "单步时序差分方法在观测一次转移后即可更新。将已有价值估计作为新目标的一部分，称为**自举**。它降低了对完整回合的依赖，但目标会受到当前价值估计误差的影响。"
          ],
          "formula": "$$V(S_t)\\leftarrow V(S_t)+\\alpha\\,[Y_t-V(S_t)],\\qquad Y_t=\\begin{cases}G_t&\\mathrm{MC}\\\\ R_t+\\gamma V(S_{t+1})&\\mathrm{TD}(0)\\end{cases}$$",
          "note": "$\\alpha$ 是学习率，$Y_t$ 是更新目标。对于单步时序差分方法，括号内的量称为时序差分误差。若下一状态为终止状态，其后续价值取零。",
          "page": 53
        },
        {
          "title": "SARSA 与 Q 学习",
          "en": "SARSA and Q-Learning",
          "definition": "SARSA 是根据实际策略选择的下一动作构造更新目标的同策略时序差分算法。Q 学习是按下一状态的最大动作价值构造更新目标的异策略时序差分算法。",
          "body": [
            "**行为策略**用于采集样本，**目标策略**是算法所评估或改进的策略。两者相同称为同策略，允许不同称为异策略。采用 $\\varepsilon$ 贪心策略时，以概率 $1-\\varepsilon$ 选择贪心动作，以概率 $\\varepsilon$ 在可行动作中均匀随机选择，从而兼顾利用已知价值和探索其他动作。",
            "SARSA 使用实际选出的 $A_{t+1}$，因此探索动作会影响更新目标。Q 学习即使采用探索策略采样，仍按最大估计价值计算目标。**深度 Q 网络（DQN）**用神经网络近似 $Q$，从存储的转移样本中随机抽取小批量进行经验回放，并用定期更新的目标网络计算目标值。"
          ],
          "formula": "$$Y_t=\\begin{cases}R_t+\\gamma Q(S_{t+1},A_{t+1})&\\mathrm{SARSA}\\\\ R_t+\\gamma\\max_{a'}Q(S_{t+1},a')&\\mathrm{Q\\text{-}learning}\\end{cases}$$",
          "note": "二者都用 $Q(S_t,A_t)\\leftarrow Q(S_t,A_t)+\\alpha[Y_t-Q(S_t,A_t)]$ 更新。若转移到终止状态，两者均取 $Y_t=R_t$。",
          "page": 57
        },
        {
          "title": "策略梯度与 REINFORCE 算法",
          "en": "Policy Gradient and REINFORCE",
          "definition": "策略梯度是期望回报对策略参数的梯度。REINFORCE 是利用当前策略采集完整轨迹，以蒙特卡洛方法估计该梯度并执行梯度上升的算法。",
          "body": [
            "对一条轨迹，策略参数决定了其中各个动作被选中的概率。利用 $\\nabla_\\theta p_\\theta(\\tau)=p_\\theta(\\tau)\\nabla_\\theta\\log p_\\theta(\\tau)$，可将对轨迹概率的求导改写为对数概率梯度的期望。各步策略概率的乘积取对数后变为求和。",
            "第十次作业考查求导对象。固定采样轨迹后，其回报是已知数值，直接对这些数值的平均数求导得到零。计算期望回报的梯度还须考虑轨迹分布随 $\\theta$ 的变化，因此要用回报乘以对数概率的梯度再取平均。"
          ],
          "formula": "$$\\nabla_\\theta J(\\theta)=\\mathbb E_{\\tau\\sim p_\\theta}\\left[G_0(\\tau)\\sum_{t=0}^{T-1}\\nabla_\\theta\\log\\pi_\\theta(A_t\\mid S_t)\\right]$$",
          "note": "这里考虑有限回合，$p_\\theta$ 是轨迹分布，$J(\\theta)=\\mathbb E_{\\tau\\sim p_\\theta}[G_0(\\tau)]$。假设初始分布、环境转移和奖励规律均不显含 $\\theta$。",
          "page": 68
        },
        {
          "title": "基线与行动者–评论家算法",
          "en": "Baseline and Actor–Critic",
          "definition": "基线是策略梯度估计中从回报权重中减去的、与当前所选动作无关的参照量。行动者–评论家算法同时学习策略和价值函数，由价值函数提供改进策略的依据。",
          "body": [
            "对每个状态，$\\sum_a\\pi_\\theta(a\\mid s)\\nabla_\\theta\\log\\pi_\\theta(a\\mid s)=\\nabla_\\theta\\sum_a\\pi_\\theta(a\\mid s)=0$。因此，在策略梯度估计中从回报权重减去状态基线 $b(s)$ 不改变其期望，适当的基线可降低方差。",
            "**行动者**是带参数的策略 $\\pi_\\theta$，**评论家**是对当前策略的价值进行估计的模型。评论家可根据时序差分误差更新参数 $w$。行动者利用估计的优势调整动作概率，在优势为正时沿增大该动作对数概率的方向更新参数。"
          ],
          "formula": "$$\\delta_t=R_t+\\gamma V_w(S_{t+1})-V_w(S_t)$$",
          "note": "$\\delta_t$ 为单步时序差分误差。若 $V_w=V^\\pi$，则 $\\mathbb E[\\delta_t\\mid S_t=s,A_t=a]=A^\\pi(s,a)$，所以可用它估计动作优势。",
          "page": 79
        }
      ],
      "example": {
        "title": "某无限时域马尔可夫决策过程仅有一个状态 $s$。两个动作 $a_1,a_2$ 都使系统确定地返回 $s$，即时奖励分别为 $1,3$，折扣因子为 $1/2$。策略 $\\pi$ 等概率选择两个动作。求 $V^\\pi$、$Q^\\pi$、最优策略及 $V^*$。",
        "steps": [
          "求期望即时奖励。两个动作各以 $1/2$ 的概率被选中，因此 $r^\\pi(s)=(1+3)/2=2$。",
          "代入贝尔曼期望方程。下一状态恒为 $s$，所以 $V^\\pi(s)=2+\\tfrac12V^\\pi(s)$，解得 $V^\\pi(s)=4$。",
          "固定首个动作，此后遵循 $\\pi$。得到 $Q^\\pi(s,a_1)=1+\\tfrac12\\times4=3$，$Q^\\pi(s,a_2)=3+\\tfrac12\\times4=5$。按策略加权平均得 $(3+5)/2=4$，与状态价值一致。",
          "代入贝尔曼最优方程。两个动作的后续状态相同，选择即时奖励较高的 $a_2$ 最优。因此 $V^*(s)=3+\\tfrac12V^*(s)$，解得 $V^*(s)=6$。",
          "用值迭代验证。从 $V_0(s)=0$ 出发，依次得到 $3,4.5,5.25,\\ldots$。一般项 $V_k(s)=6(1-2^{-k})$ 收敛至 $6$。"
        ]
      },
      "pitfalls": [
        "即时奖励是单步反馈，回报是多个时刻奖励的累积。价值函数是给定条件下回报的期望。",
        "贝尔曼期望方程按给定策略对动作加权平均，最优方程对各动作的期望回报取最大值。两者都须考虑环境转移的随机性。",
        "同策略和异策略的区别在于行为策略与目标策略的关系，不能仅由样本是实时采集还是预先存储来判定。"
      ],
      "check": {
        "q": "设 $R_t=1$、$\\gamma=0.5$，下一状态有两个动作，估计价值分别为 $2$ 和 $6$。行为策略实际选择了第一个动作。分别计算 SARSA 与 Q 学习的单步更新目标。",
        "a": "SARSA 采用实际选择的动作，目标为 $1+0.5\\times2=2$。Q 学习采用最大动作价值，目标为 $1+0.5\\times6=4$。二者都是更新目标，计算更新后的动作价值还需要当前估计与学习率。",
        "type": "简答"
      },
      "title": "强化学习",
      "stage": 5
    }
  ],
  "sets": [
    {
      "id": 1,
      "title": "泛化、容量与概率分布",
      "questions": [
        {
          "lecture": 1,
          "tag": "训练误差与测试误差",
          "type": "判断",
          "q": "在相同的训练集和测试集上评价分类器 $A$ 和 $B$。若 $A$ 的测试误差小于 $B$ 的测试误差，则 $A$ 的训练误差也必然更小。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "训练误差和测试误差分别是模型在训练集和独立测试集上的平均损失。两个模型在不同样本集上的误差排序可能不同。",
          "steps": [
            "在 0–1 损失下，预测错误的损失为 1，预测正确的损失为 0，平均损失即错误率。设训练集和测试集各有 100 个样本。",
            "假设 $A$ 的训练错误率为 5%、测试错误率为 8%，$B$ 的训练错误率为 1%、测试错误率为 15%。此时 $8\\%<15\\%$，但 $5\\%>1\\%$，构成反例。"
          ],
          "section": 8,
          "id": "1-1",
          "hw": 1,
          "idx": 0
        },
        {
          "lecture": 1,
          "tag": "泛化能力",
          "type": "判断",
          "q": "在训练数据与未来观测来自同一分布的监督学习中，主要目标之一是使模型在未参与训练的新样本上的期望损失尽可能小。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "泛化能力指模型在目标分布的新样本上保持良好预测性能的能力。泛化误差是模型在该分布上的期望损失。",
          "steps": [
            "设 $P$ 为样本的联合分布，$h$ 为预测函数，$\\ell$ 为损失函数。模型的泛化误差定义为 $E(h)=\\mathbb E_{(x,y)\\sim P}[\\ell(h(x),y)]$。",
            "训练时只能根据有限样本估计这一期望。对给定模型，取与训练及模型选择过程独立、来自 $P$ 的测试样本，平均测试损失是泛化误差的无偏估计。"
          ],
          "section": 8,
          "id": "1-2",
          "hw": 1,
          "idx": 1
        },
        {
          "lecture": 1,
          "tag": "交叉验证与超参数选择",
          "type": "判断",
          "q": "可以依据各候选超参数在 $K$ 折交叉验证中的平均验证误差选择超参数。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "超参数是在模型拟合之前设定的量，例如正则化系数。交叉验证通过多次划分训练子集和验证子集，估计各候选设置的预测误差。",
          "steps": [
            "以五折交叉验证为例，将训练数据分为大小相近的五个互斥子集。对每个候选值，依次用一个子集验证，在其余四个子集上重新拟合模型。",
            "若每折大小相同，可用五次验证误差的算术平均值比较候选值。选择平均误差较小的设置后，在全部训练数据上重新拟合，用独立测试集进行最终评价。"
          ],
          "section": 11,
          "id": "1-3",
          "hw": 1,
          "idx": 2
        },
        {
          "lecture": 1,
          "tag": "欠拟合的判别条件",
          "type": "判断",
          "q": "仅根据测试误差较高这一条件，就能断定模型发生了欠拟合。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "欠拟合指模型未能充分拟合数据中的系统性规律，常表现为训练误差和测试误差均较高。测试误差高还可能由过拟合或分布变化引起。",
          "steps": [
            "例如，同一任务中已有模型的训练错误率和测试错误率均约为 5%。若另一模型相应的错误率为 36% 和 38%，应检查模型容量和优化是否充分。",
            "若另一模型的训练错误率为 1%、测试错误率为 38%，则存在明显的泛化差距，应进一步检查过拟合及训练分布与测试分布之间的差异。"
          ],
          "section": 9,
          "id": "1-4",
          "hw": 1,
          "idx": 3
        },
        {
          "lecture": 1,
          "tag": "模型容量与欠拟合",
          "type": "判断",
          "q": "当模型容量相对于目标函数的复杂程度过低时，通常会出现过拟合。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "模型容量描述假设空间表示不同函数的能力。容量过低会限制对目标函数的逼近精度，通常增加欠拟合的风险。",
          "steps": [
            "设目标函数为 $y=x^2$，训练样本为 $(-1,1),(0,0),(1,1)$，假设空间仅含形如 $h(x)=wx+b$ 的仿射函数。",
            "若同时拟合两端点，须满足 $-w+b=1$ 和 $w+b=1$，由此得 $w=0,b=1$。此时 $h(0)=1$，与中间样本的目标值 0 不符。这种误差来自假设空间的限制。"
          ],
          "section": 9,
          "id": "1-5",
          "hw": 1,
          "idx": 4
        },
        {
          "lecture": 1,
          "tag": "正则化与泛化误差",
          "type": "判断",
          "q": "正则化的目的仅在于降低训练误差，因而不能改善模型的泛化性能。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "正则化通过对参数或函数的复杂度施加约束，抑制过拟合。适当的正则化可能增大训练误差，同时降低泛化误差。",
          "steps": [
            "设 $\\widehat E(w)$ 为训练集上的平均损失。平方二范数正则化使用目标函数 $J(w)=\\widehat E(w)+\\lambda\\|w\\|_2^2$，其中 $\\lambda\\ge0$ 控制惩罚强度。",
            "若未正则化时已经达到 $\\widehat E$ 的全局最小值，加入惩罚后的解不能进一步降低这一最小值。适度约束权重可以降低模型对训练样本随机波动的敏感性，$\\lambda$ 过大则可能导致欠拟合。"
          ],
          "section": 10,
          "id": "1-6",
          "hw": 1,
          "idx": 5
        },
        {
          "lecture": 2,
          "tag": "KL 散度与距离公理",
          "type": "判断",
          "q": "在同一有限样本空间上，KL 散度 $D_{\\mathrm{KL}}(P\\|Q)$ 满足距离度量的全部公理。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "KL 散度是两个分布之间的相对熵，一般不满足对称性。距离度量则必须对任意 $P,Q$ 满足 $d(P,Q)=d(Q,P)$。",
          "steps": [
            "记 $P=(p_i)$、$Q=(q_i)$。离散分布的 KL 散度为 $D_{\\mathrm{KL}}(P\\|Q)=\\sum_{i:p_i>0}p_i\\log(p_i/q_i)$。若某一项满足 $p_i>0,q_i=0$，散度为正无穷。",
            "取 $P=(1,0)$、$Q=(1/2,1/2)$，则 $D_{\\mathrm{KL}}(P\\|Q)=\\log 2$，而 $D_{\\mathrm{KL}}(Q\\|P)=+\\infty$。这一反例已否定对称性。"
          ],
          "section": 13,
          "id": "1-7",
          "hw": 1,
          "idx": 6
        },
        {
          "lecture": 2,
          "tag": "联合高斯分布的边缘分布",
          "type": "判断",
          "q": "设随机向量 $X_1,X_2$ 的联合分布为非退化多元高斯分布，$X_2$ 的边缘分布仍有可能是非高斯分布。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "边缘分布是联合分布对其余变量积分或求和得到的分布。联合高斯向量的任意子向量都服从高斯分布。",
          "steps": [
            "记 $X=(X_1^\\top,X_2^\\top)^\\top\\sim\\mathcal N(\\mu,\\Sigma)$，其中 $\\mu_i$ 为第 $i$ 个子向量的均值，$\\Sigma_{ij}$ 为相应协方差分块。",
            "高斯分布在线性变换下满足 $AX\\sim\\mathcal N(A\\mu,A\\Sigma A^\\top)$。取坐标选择矩阵 $A=[0\\ I]$ 即得 $X_2\\sim\\mathcal N(\\mu_2,\\Sigma_{22})$。反过来，仅有两个高斯边缘分布不足以推出联合高斯性。"
          ],
          "section": 10,
          "id": "1-8",
          "hw": 1,
          "idx": 7
        },
        {
          "lecture": 2,
          "tag": "联合高斯分布的条件分布",
          "type": "判断",
          "q": "设 $X_1,X_2$ 联合服从高斯分布，且 $\\Sigma_{11}=\\operatorname{Cov}(X_1)$ 可逆。给定 $X_1=x_1$ 时，$X_2$ 的条件分布仍为高斯分布。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "条件分布描述已知部分随机变量取值时其余变量的概率分布。联合高斯分布的条件均值是给定值的仿射函数，条件协方差与给定值无关。",
          "steps": [
            "记 $\\mu_i=\\mathbb E[X_i]$、$\\Sigma_{ij}=\\operatorname{Cov}(X_i,X_j)$，令 $B=\\Sigma_{21}\\Sigma_{11}^{-1}$。构造残差 $U=X_2-\\mu_2-B(X_1-\\mu_1)$。",
            "由于 $\\operatorname{Cov}(U,X_1)=\\Sigma_{21}-B\\Sigma_{11}=0$，且 $U$ 与 $X_1$ 联合高斯，二者独立。由 $X_2=\\mu_2+B(X_1-\\mu_1)+U$ 得到$$X_2\\mid X_1=x_1\\sim\\mathcal N\\big(\\mu_2+B(x_1-\\mu_1),\\,\\Sigma_{22}-B\\Sigma_{12}\\big).$$",
            "若 $X_1,X_2$ 均为标准正态且相关系数为 $0.6$，则 $X_2\\mid X_1=2\\sim\\mathcal N(1.2,0.64)$，其中 $0.64=1-0.6^2$ 为条件方差。"
          ],
          "section": 11,
          "id": "1-9",
          "hw": 1,
          "idx": 8
        },
        {
          "lecture": 2,
          "tag": "熵与交叉熵",
          "type": "判断",
          "q": "交叉熵 $H(P,Q)$ 只反映真实分布 $P$ 自身的不确定性，与预测分布 $Q$ 无关。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "熵 $H(P)$ 衡量分布 $P$ 自身的不确定性。交叉熵 $H(P,Q)$ 是以 $P$ 为权重对预测概率的负对数取期望，通常随 $Q$ 改变。",
          "steps": [
            "对有限离散分布，$H(P)=-\\sum_i p_i\\log p_i$，其中约定 $0\\log 0=0$。当所有 $p_i>0$ 的位置均有 $q_i>0$ 时，$$H(P,Q)=-\\sum_{i:p_i>0}p_i\\log q_i=H(P)+D_{\\mathrm{KL}}(P\\|Q).$$",
            "取 $P=(1,0)$，则 $H(P)=0$。若 $Q=(1/2,1/2)$，交叉熵为 $\\log 2$。若 $Q=(1/4,3/4)$，交叉熵为 $\\log 4$。"
          ],
          "section": 13,
          "id": "1-10",
          "hw": 1,
          "idx": 9
        }
      ]
    },
    {
      "id": 2,
      "title": "朴素贝叶斯与先验",
      "questions": [
        {
          "lecture": 3,
          "tag": "朴素贝叶斯与狄利克雷先验",
          "type": "计算",
          "q": "在 15 条爬山记录中，类别“是”和“否”分别有 9 条和 6 条。给定类别，天气、温度、湿度和风力相互独立，可能取值数依次为 $3,3,3,2$。对待分类向量 $x=(\\text{阴},\\text{适中},\\text{中},\\text{弱})$，四项特征分别与目标值相同的记录数在“是”类中为 $(4,4,6,6)$，在“否”类中为 $(0,3,1,2)$。按（是，否）排列，类别概率向量的先验为 $\\operatorname{Dir}(2,3)$，各类各特征的条件概率向量独立采用参数全为 1 的狄利克雷先验。分别代入参数的最大似然估计、最大后验估计（MAP）和后验均值，得到的爬山概率依次是多少？",
          "options": [
            "100%、95.03%、95.03%",
            "100%、100%、约 95.03%",
            "60%、55%、约 95.92%",
            "100%、100%、约 95.92%"
          ],
          "answer": 1,
          "explain": "朴素贝叶斯用类别先验概率与各特征的类条件概率之积计算联合概率。“否”类没有阴天观测，最大似然估计和本题的 MAP 估计均给出零条件概率，后验均值则对未观测取值保留了正概率。",
          "steps": [
            "用 $+,-$ 分别表示“是”和“否”。由类条件独立性，$s_c=P(y=c)\\prod_{d=1}^4P(x_d\\mid y=c)$。根据贝叶斯公式，$P(y=+\\mid x)=s_+/(s_++s_-)$。",
            "最大似然估计以样本频率估计各项概率。$s_+=\\frac9{15}\\frac49\\frac49\\frac69\\frac69>0$，$s_-=\\frac6{15}\\frac06\\frac36\\frac16\\frac26=0$，故爬山概率为 1。",
            "狄利克雷后验参数等于先验参数与观测计数之和。类别概率向量的后验为 $\\operatorname{Dir}(11,9)$，众数为 $(10/18,8/18)$。各特征的先验参数均为 1，故条件概率的后验众数等于类内频率。“否”类的阴天概率在边界取 0，MAP 估计仍给出爬山概率 1。",
            "后验均值法得到的类别概率为 $(11/20,9/20)$。若某特征有 $K$ 个可能取值，某类的 $n$ 条记录中有 $m$ 条取目标值，则条件概率的后验均值为 $(m+1)/(n+K)$。湿度共有三种可能取值，计算时须取 $K=3$。$$\\begin{aligned}s_+&=\\tfrac{11}{20}\\tfrac5{12}\\tfrac5{12}\\tfrac7{12}\\tfrac7{11}=\\tfrac{245}{6912},\\\\s_-&=\\tfrac9{20}\\tfrac19\\tfrac49\\tfrac29\\tfrac38=\\tfrac1{540}.\\end{aligned}$$",
            "归一化得到 $P(y=+\\mid x)=1225/1289\\approx95.03\\%$，$P(y=-\\mid x)=64/1289\\approx4.97\\%$。选项中的 $95.92\\%$ 对应将类别先验参数次序颠倒后的结果。"
          ],
          "section": 7,
          "id": "2-1",
          "hw": 2,
          "idx": 0
        }
      ]
    },
    {
      "id": 3,
      "title": "高斯分类器",
      "questions": [
        {
          "lecture": 3,
          "tag": "共享协方差矩阵的最大似然估计",
          "type": "计算",
          "q": "给定 $N$ 个独立同分布的带标签样本 $(x_n,y_n)$，其中 $x_n\\in\\mathbb R^D$，$y_n\\in\\{1,\\ldots,C\\}$，每类均有观测。设 $x\\mid y=c\\sim\\mathcal N(\\mu_c,\\Sigma)$，各类均值未知、协方差矩阵相同。记 $\\widehat\\mu_c$ 为第 $c$ 类样本均值，$\\bar x$ 为全体样本均值，$r_n=x_n-\\widehat\\mu_{y_n}$。若类内散布矩阵正定，以下哪个公式给出 $\\Sigma$ 的最大似然估计？",
          "options": [
            "$\\frac1{N-C}\\sum_n r_nr_n^\\top$",
            "$\\frac1N\\sum_n(x_n-\\bar x)(x_n-\\bar x)^\\top$",
            "$\\frac1N\\sum_n r_nr_n^\\top$",
            "$\\frac1C\\sum_n r_nr_n^\\top$"
          ],
          "answer": 2,
          "explain": "共享协方差矩阵描述各类别内部特征的共同变异性。最大似然估计是各样本相对于所属类别均值的离差外积之和除以总样本数 $N$。",
          "steps": [
            "记 $N_c$ 为第 $c$ 类的样本量，$\\alpha_c=P(y=c)$，$u_n=x_n-\\mu_{y_n}$。将类别先验与类条件高斯密度相乘，对独立样本的联合似然取对数，略去与参数无关的常数，得$$\\ell=\\sum_c N_c\\log\\alpha_c-\\frac N2\\log|\\Sigma|-\\frac12\\sum_n u_n^\\top\\Sigma^{-1}u_n.$$",
            "对各类均值 $\\mu_c$ 求偏导并令梯度为零，得到 $\\Sigma^{-1}\\sum_{n:y_n=c}(x_n-\\mu_c)=0$。由 $\\Sigma$ 正定可得 $\\widehat\\mu_c=\\frac1{N_c}\\sum_{n:y_n=c}x_n$，代入后 $u_n=r_n$。",
            "定义类内散布矩阵 $S=\\sum_n r_nr_n^\\top$，精度矩阵 $\\Lambda=\\Sigma^{-1}$。利用 $r_n^\\top\\Lambda r_n=\\operatorname{tr}(\\Lambda r_nr_n^\\top)$，将有关项改写为$$\\ell(\\Lambda)=\\frac N2\\log|\\Lambda|-\\frac12\\operatorname{tr}(\\Lambda S)+\\mathrm{const}.$$",
            "对 $\\Lambda$ 求导得 $\\nabla_\\Lambda\\ell=\\frac N2\\Lambda^{-1}-\\frac12S$。令梯度为零，得 $\\widehat\\Sigma=\\widehat\\Lambda^{-1}=S/N$。当 $S$ 正定时，该解位于正定矩阵集合内，由对数行列式的严格凹性可知它是唯一最大值点。",
            "每类均值分别估计时，无偏估计使用分母 $N-C$。若采用全体样本均值 $\\bar x$ 计算离差，则散布矩阵还包含类间散布，所得估计一般不同。"
          ],
          "section": 10,
          "id": "3-1",
          "hw": 3,
          "idx": 0
        }
      ]
    },
    {
      "id": 4,
      "title": "高斯线性回归",
      "questions": [
        {
          "lecture": 5,
          "tag": "高斯线性回归的似然与权重后验",
          "type": "计算",
          "q": "设 $N$ 个观测在给定输入后条件独立，$y_n\\mid x_n\\sim\\mathcal N(w^\\top x_n+b,\\sigma^2)$，方差 $\\sigma^2>0$ 已知。令 $r_n=y_n-w^\\top x_n-b$，$x_{ni}$ 为 $x_n$ 的第 $i$ 个分量。写出条件似然 $L(w,b)$ 及其对 $w_i,b$ 的偏导数。在给定 $b$ 且 $w\\sim\\mathcal N(0,\\alpha^2 I)$、$\\alpha>0$ 时求权重后验。下列哪一项是 $\\partial L/\\partial w_i$？",
          "options": [
            "$\\frac1{\\sigma^2}\\sum_n r_n x_{ni}$",
            "$\\frac L{\\sigma^2}\\sum_n r_n x_{ni}$",
            "$-\\frac L{\\sigma^2}\\sum_n r_n x_{ni}$",
            "$\\frac L{\\sigma^2}\\sum_n r_n$"
          ],
          "answer": 1,
          "explain": "条件似然是观测响应的联合条件密度关于参数的函数。对正的似然函数，链式法则给出 $\\partial L/\\partial w_i=L\\,\\partial\\log L/\\partial w_i$，因此两种导数相差因子 $L$。",
          "steps": [
            "根据条件独立性，将 $N$ 个一维高斯密度相乘，得到$$L=(2\\pi\\sigma^2)^{-N/2}\\exp\\!\\left(-\\frac{\\sum_n r_n^2}{2\\sigma^2}\\right).$$",
            "由 $\\partial r_n/\\partial w_i=-x_{ni}$ 和 $\\partial r_n/\\partial b=-1$，分别求残差平方和的导数，再对指数函数求导，得$$\\frac{\\partial L}{\\partial w_i}=\\frac L{\\sigma^2}\\sum_n r_n x_{ni},\\qquad \\frac{\\partial L}{\\partial b}=\\frac L{\\sigma^2}\\sum_n r_n.$$",
            "设设计矩阵 $X$ 的第 $n$ 行为 $x_n^\\top$，$y=(y_1,\\ldots,y_N)^\\top$，$\\mathbf1$ 为全 1 列向量，$y_b=y-b\\mathbf1$。给定 $b$ 后，权重后验正比于条件似然与权重先验之积。略去常数，对数后验为 $-\\|y_b-Xw\\|_2^2/(2\\sigma^2)-\\|w\\|_2^2/(2\\alpha^2)$。",
            "将对数后验配方为 $-\\tfrac12(w-m)^\\top S^{-1}(w-m)$ 加常数，比较二次项和一次项系数，得到后验协方差 $S$ 与均值 $m$。$$\\begin{aligned}S&=(\\alpha^{-2}I+\\sigma^{-2}X^\\top X)^{-1},\\\\m&=S\\sigma^{-2}X^\\top y_b,\\\\w\\mid X,y,b&\\sim\\mathcal N(m,S).\\end{aligned}$$",
            "若还需对未知截距 $b$ 积分，须另行指定其先验。若采用独立平坦先验 $p(b)\\propto1$，边缘化后等价于中心化数据。令 $H=I-\\mathbf1\\mathbf1^\\top/N$，可用 $HX,Hy$ 分别代替上式中的 $X,y_b$。"
          ],
          "section": 9,
          "id": "4-1",
          "hw": 4,
          "idx": 0
        }
      ]
    },
    {
      "id": 5,
      "title": "反向传播与网络训练",
      "questions": [
        {
          "lecture": 6,
          "tag": "全连接神经网络的反向传播",
          "type": "计算",
          "q": "设全连接前馈网络的输入为 $(x_1,x_2)$，隐藏层有两个 Sigmoid 单元 $h_1,h_2$，输出层通过 Softmax 得到三类概率 $\\hat y_1,\\hat y_2,\\hat y_3$。记 $w^{(\\ell)}_{ij}$ 为第 $\\ell-1$ 层第 $i$ 个单元至第 $\\ell$ 层第 $j$ 个单元的权重。给定独热标签 $(0,1,0)$ 和单样本交叉熵损失 $J$，求两层权重的梯度。下列哪一项是 $\\partial J/\\partial w^{(2)}_{12}$？",
          "options": [
            "$h_1\\hat y_2$",
            "$x_1(\\hat y_2-1)$",
            "$h_1(\\hat y_2-1)$",
            "$h_1(1-h_1)(\\hat y_2-1)$"
          ],
          "answer": 2,
          "explain": "反向传播利用链式法则由输出层逐层计算损失对参数的梯度。全连接层中，权重的偏导数等于上一层相应的激活值乘以损失对本层相应线性输入的偏导数。",
          "steps": [
            "前向计算中，隐藏层线性输入为 $a_j=\\sum_{i=1}^2x_iw^{(1)}_{ij}+b_j^{(1)}$，激活值为 $h_j=\\sigma(a_j)$。输出层得分为 $o_k=\\sum_{j=1}^2h_jw^{(2)}_{jk}+b_k^{(2)}$，预测概率为 $\\hat y_k=e^{o_k}/\\sum_m e^{o_m}$。",
            "真实类别为第 2 类，交叉熵为 $J=-\\log\\hat y_2=-o_2+\\log\\sum_m e^{o_m}$。令 $\\delta_k=\\partial J/\\partial o_k$，则 $\\delta=(\\hat y_1,\\hat y_2-1,\\hat y_3)^\\top$。",
            "由 $\\partial o_k/\\partial w^{(2)}_{jk}=h_j$，得 $\\partial J/\\partial w^{(2)}_{jk}=h_j\\delta_k$。取 $j=1,k=2$，得到 $h_1(\\hat y_2-1)$。输出层的六个偏导数组成矩阵$$\\nabla_{W^{(2)}}J=\\begin{pmatrix}h_1\\\\h_2\\end{pmatrix}\\begin{pmatrix}\\hat y_1&\\hat y_2-1&\\hat y_3\\end{pmatrix}.$$每一行的和都应为零。",
            "隐藏单元 $h_j$ 影响全部三个输出。将损失对 $h_j$ 的三项梯度贡献相加，再乘以 Sigmoid 函数的导数，得到$$g_j=\\frac{\\partial J}{\\partial a_j}=h_j(1-h_j)\\sum_{k=1}^3 w^{(2)}_{jk}\\delta_k.$$",
            "由 $\\partial a_j/\\partial w^{(1)}_{ij}=x_i$，得到其余四个权重的偏导数 $\\partial J/\\partial w^{(1)}_{ij}=x_i g_j$。$$\\nabla_{W^{(1)}}J=\\begin{pmatrix}x_1g_1&x_1g_2\\\\x_2g_1&x_2g_2\\end{pmatrix}.$$"
          ],
          "section": 5,
          "id": "5-1",
          "hw": 5,
          "idx": 0
        },
        {
          "lecture": 6,
          "tag": "早停法与二范数正则化",
          "type": "判断",
          "q": "根据验证误差提前停止训练，以及在训练目标中加入权重的平方二范数惩罚，都可以用于抑制过拟合。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "早停法与二范数正则化均可限制模型的有效复杂度，前者限制训练过程，后者显式改变优化目标。",
          "steps": [
            "早停法在训练过程中监测验证误差。若连续若干次评估未见改善，可停止训练并选用验证误差最小时的参数。",
            "二范数正则化将训练目标改为 $\\widehat E(w)+\\lambda\\|w\\|_2^2$，其中 $\\lambda>0$，$\\widehat E$ 为经验风险。两种方法的目标相似，所得参数一般不同。"
          ],
          "section": 10,
          "id": "5-2",
          "hw": 5,
          "idx": 1
        },
        {
          "lecture": 6,
          "tag": "隐藏层激活函数",
          "type": "判断",
          "q": "函数处处可微是其适合作为神经网络隐藏层激活函数的充分条件。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "激活函数将神经元的线性输入转换为输出。可微性本身无法保证激活函数保留输入信息或为网络引入有效的非线性。",
          "steps": [
            "常数函数 $f(a)=1$ 处处可微，但其输出与输入无关，且 $f'(a)=0$。若隐藏层全部采用该函数，则损失通过该层传向前一层的梯度为零。",
            "恒等函数 $f(a)=a$ 也处处可微。若各隐藏层均采用恒等函数，两次仿射变换可合并为 $W_2W_1x+W_2b_1+b_2$，多层复合仍为仿射映射。"
          ],
          "section": 3,
          "id": "5-3",
          "hw": 5,
          "idx": 2
        },
        {
          "lecture": 6,
          "tag": "随机失活（Dropout）",
          "type": "判断",
          "q": "在全连接层后应用标准 Dropout，会增加网络的可训练参数数量。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "Dropout 是训练时随机将部分激活值置零的正则化方法。掩码通过随机抽样产生，保留概率通常为预设的超参数。",
          "steps": [
            "设保留概率为 $p\\in(0,1]$，$m_j\\sim\\operatorname{Bernoulli}(p)$。采用训练时缩放的实现时，输出为 $\\tilde h_j=m_jh_j/p$，故 $\\mathbb E[\\tilde h_j\\mid h_j]=h_j$。推理时使用 $h_j$。",
            "若全连接层有 $10\\times20$ 个权重和 20 个偏置，则可训练参数共 220 个。加入标准 Dropout 后，权重和偏置数量均不变。"
          ],
          "section": 11,
          "id": "5-4",
          "hw": 5,
          "idx": 3
        },
        {
          "lecture": 6,
          "tag": "批标准化（Batch Normalization）",
          "type": "判断",
          "q": "在一定条件下，批标准化可以改善神经网络的泛化性能。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "批标准化利用小批量内的统计量对各特征进行标准化，再施加可学习的缩放和平移。批次变化引入的随机扰动可能产生正则化作用。",
          "steps": [
            "对某一特征，设小批量均值和方差为 $\\mu_B,\\sigma_B^2$，则输出为 $y=\\gamma(x-\\mu_B)/\\sqrt{\\sigma_B^2+\\epsilon}+\\beta$。其中 $\\gamma,\\beta$ 是可学习参数，$\\epsilon>0$ 用于保证数值稳定性。",
            "同一样本在不同批次中的标准化结果可能不同。推理时通常采用训练期间累计的均值和方差估计。泛化效果与批量大小、数据分布等因素有关。"
          ],
          "section": 9,
          "id": "5-5",
          "hw": 5,
          "idx": 4
        },
        {
          "lecture": 6,
          "tag": "自适应学习率",
          "type": "判断",
          "q": "当不同参数的梯度尺度差异显著时，采用自适应学习率有助于改善神经网络的优化过程。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "自适应学习率方法利用历史梯度的统计量，为不同参数调整有效步长。这可以缓解统一步长难以适应不同梯度尺度的问题。",
          "steps": [
            "以 Adam 为例，记 $g_t$ 为第 $t$ 次迭代的梯度。算法分别对 $g_t$ 和逐元素平方 $g_t^2$ 作指数移动平均，经偏差修正后得到一阶矩估计 $\\hat m_t$ 和二阶原点矩估计 $\\hat v_t$。",
            "各参数的更新量为 $-\\eta\\hat m_t/(\\sqrt{\\hat v_t}+\\epsilon)$。二阶矩估计越大，乘在一阶矩估计上的有效步长越小。基础学习率 $\\eta$ 仍需根据任务设定。"
          ],
          "section": 6,
          "id": "5-6",
          "hw": 5,
          "idx": 5
        }
      ]
    },
    {
      "id": 6,
      "title": "卷积网络的尺寸",
      "questions": [
        {
          "lecture": 7,
          "tag": "卷积神经网络的张量尺寸与参数量",
          "type": "计算",
          "q": "输入特征图尺寸为 $256\\times256\\times3$，按高度、宽度、通道数排列。六个卷积层的输出通道数依次为 $64,64,128,256,256,512$，第 2、5、6 个卷积层后各接一次最大池化。卷积核为 $3\\times3$，步长为 1，每侧填充 1。池化窗口为 $2\\times2$，步长为 2，无填充。最后将特征图展平，依次接含 4096 和 1000 个单元的全连接层。各层均无偏置。求每层的权重尺寸和输出尺寸，并选出第一个全连接层的权重数量。",
          "options": [
            "$64\\times64\\times512\\times4096$",
            "$32\\times32\\times512\\times4096$",
            "$32\\times32\\times256\\times4096$",
            "$512\\times4096$"
          ],
          "answer": 1,
          "explain": "本题的卷积保持空间尺寸不变，三次最大池化依次将特征图边长减至 128、64 和 32。展平操作将所有位置和通道的特征排列为一个向量，因此第一个全连接层的输入维数为 $32\\times32\\times512=524\\,288$。",
          "steps": [
            "设单边输入长度为 $H$，每侧填充为 $P$，窗口长度为 $K$，步长为 $S$，则单边输出长度为 $\\lfloor(H+2P-K)/S\\rfloor+1$。代入本题参数，卷积输出长度为 $H$，池化输出长度为 $\\lfloor H/2\\rfloor$。",
            "标准卷积权重张量尺寸为 $3\\times3\\times C_{\\rm in}\\times C_{\\rm out}$。最大池化没有可训练参数，以 0 表示。下表三列依次列出层名、权重尺寸和输出尺寸。$$\\begin{array}{c|c|c}\\text{卷积 1}&3\\times3\\times3\\times64&256\\times256\\times64\\\\\\text{卷积 2}&3\\times3\\times64\\times64&256\\times256\\times64\\\\\\text{池化 1}&0&128\\times128\\times64\\end{array}$$",
            "第 3 个卷积层的输入为 $128\\times128\\times64$。第 3 至第 5 个卷积层依次更新输出通道数，随后进行第二次池化。$$\\begin{array}{c|c|c}\\text{卷积 3}&3\\times3\\times64\\times128&128\\times128\\times128\\\\\\text{卷积 4}&3\\times3\\times128\\times256&128\\times128\\times256\\\\\\text{卷积 5}&3\\times3\\times256\\times256&128\\times128\\times256\\\\\\text{池化 2}&0&64\\times64\\times256\\end{array}$$",
            "第 6 个卷积层将输出通道数增至 512。第三次最大池化保持通道数不变。$$\\begin{array}{c|c|c}\\text{卷积 6}&3\\times3\\times256\\times512&64\\times64\\times512\\\\\\text{池化 3}&0&32\\times32\\times512\\end{array}$$",
            "第一个全连接层的权重矩阵为 $524\\,288\\times4096$，共 $2\\,147\\,483\\,648$ 个权重，输出维数为 4096。第二个全连接层的权重矩阵为 $4096\\times1000$，输出维数为 1000。六个卷积层共含 $2\\,176\\,704$ 个权重，全网共有 $2\\,153\\,756\\,352$ 个参数。"
          ],
          "section": 4,
          "id": "6-1",
          "hw": 6,
          "idx": 0
        }
      ]
    },
    {
      "id": 7,
      "title": "循环神经网络与 LSTM",
      "questions": [
        {
          "lecture": 8,
          "tag": "循环神经网络的前向递推",
          "type": "计算",
          "q": "给定一维线性循环神经网络 $h_t=wh_{t-1}+ux_t$、$o_t=vh_t$，初始隐藏状态 $h_0=0$，参数 $w=2,u=5,v=3$。输入序列为 $(2,-0.5,1,1)$。求各时刻的隐藏状态和输出，并选出 $(h_4,o_4)$ 的值。",
          "options": [
            "$(40,120)$",
            "$(95,285)$",
            "$(85,255)$",
            "$(255,765)$"
          ],
          "answer": 2,
          "explain": "隐藏状态 $h_t$ 由前一时刻的隐藏状态和当前输入共同决定，输出 $o_t$ 由当前隐藏状态决定。本题的线性递推不包含额外的非线性激活函数。",
          "steps": [
            "$t=1$ 时，$h_1=2\\times0+5\\times2=10$，$o_1=3\\times10=30$。",
            "$t=2$ 时，$h_2=2\\times10+5\\times(-0.5)=17.5$，$o_2=3\\times17.5=52.5$。",
            "$t=3$ 时，$h_3=2\\times17.5+5\\times1=40$，$o_3=3\\times40=120$。",
            "$t=4$ 时，$h_4=2\\times40+5\\times1=85$，$o_4=3\\times85=255$。",
            "由 $h_0=0$ 展开递推式得 $h_t=5\\sum_{s=1}^t2^{t-s}x_s$。代入 $t=4$，得 $h_4=5[8\\times2+4\\times(-0.5)+2\\times1+1]=85$，与逐步计算一致。"
          ],
          "section": 2,
          "id": "7-1",
          "hw": 7,
          "idx": 0
        },
        {
          "lecture": 8,
          "tag": "序列级损失与逐时刻损失",
          "type": "判断",
          "q": "循环神经网络的训练损失必须定义为序列中每个时刻对应损失的总和。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "损失函数衡量预测结果与监督目标的差异。监督目标可以对应整段序列，也可以分别对应序列中的各个位置。",
          "steps": [
            "在序列分类中，长度为 $T$ 的序列只有一个类别标签 $y$。若由末时刻隐藏状态 $h_T$ 预测类别分布 $p$，则交叉熵损失为 $J=-\\log p_y$。",
            "在序列标注中，每个位置都对应一个目标标签 $y_t$。若第 $t$ 个位置的预测分布为 $p_t$，可使用 $J=-\\sum_{t=1}^T\\log p_{t,y_t}$ 或其平均值。"
          ],
          "section": 1,
          "id": "7-2",
          "hw": 7,
          "idx": 1
        },
        {
          "lecture": 8,
          "tag": "定长序列与参数共享",
          "type": "判断",
          "q": "循环神经网络只适用于长度可变的输入，无法对样本长度均为 $T$ 的定长序列建模。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "定长序列是所有样本具有相同时间步数的序列。循环神经网络在各时刻共享参数，对定长序列可统一展开 $T$ 步。",
          "steps": [
            "设状态更新函数为 $f_\\theta$，固定初始状态 $h_0$ 后，依次计算 $h_t=f_\\theta(h_{t-1},x_t)$，其中 $t=1,\\ldots,T$。",
            "每个样本均使用相同的参数 $\\theta$ 和相同的递推次数 $T$。参数共享没有要求不同样本的序列长度必须不同。"
          ],
          "section": 1,
          "id": "7-3",
          "hw": 7,
          "idx": 2
        },
        {
          "lecture": 8,
          "tag": "长短期记忆网络与梯度消失",
          "type": "判断",
          "q": "长短期记忆网络（LSTM）可缓解循环神经网络沿时间反向传播时的梯度消失问题。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "梯度消失指反向传播中连续相乘的导数使较早时刻的梯度衰减至接近零。LSTM 的细胞状态通过加法更新，为梯度提供受遗忘门控制的直接传播路径。",
          "steps": [
            "细胞状态满足 $c_t=f_t\\odot c_{t-1}+i_t\\odot\\tilde c_t$。其中 $f_t$ 为遗忘门，$i_t$ 为输入门，$\\tilde c_t$ 为候选细胞状态，$\\odot$ 表示逐元素乘法。",
            "仅考虑由 $c_{t-1}$ 直接到 $c_t$ 的路径，每个分量的局部导数等于对应遗忘门分量。若该分量连续 20 步均为 $0.99$，导数连乘积为 $0.99^{20}\\approx0.818$。若每步均为 $0.5$，则为 $0.5^{20}\\approx9.54\\times10^{-7}$。",
            "完整梯度还包含经由隐藏状态和各门的间接项。遗忘门的值依赖输入及参数，因此 LSTM 仍有可能出现梯度消失。"
          ],
          "section": 5,
          "id": "7-4",
          "hw": 7,
          "idx": 3
        },
        {
          "lecture": 8,
          "tag": "LSTM 循环单元的参数量",
          "type": "判断",
          "q": "设普通 RNN 与标准 LSTM 的输入维数均为 $d$，隐藏维数均为 $h$。每组仿射变换使用一个偏置向量，且仅统计循环单元本身的参数。此时 LSTM 的参数量为普通 RNN 的两倍。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "标准 LSTM 分别计算输入门、遗忘门、输出门和候选细胞状态，包含四组独立的仿射变换。普通 RNN 的状态更新只需一组。",
          "steps": [
            "每组变换包含 $hd$ 个输入权重、$h^2$ 个循环权重和 $h$ 个偏置，共 $h(d+h+1)$ 个参数。",
            "两种单元的参数量分别为 $h(d+h+1)$ 与 $4h(d+h+1)$，比值为 4。例如 $d=3,h=2$ 时，普通 RNN 有 12 个参数，标准 LSTM 有 48 个。"
          ],
          "section": 5,
          "id": "7-5",
          "hw": 7,
          "idx": 4
        },
        {
          "lecture": 8,
          "tag": "循环神经网络与文本分类",
          "type": "判断",
          "q": "循环神经网络可以编码文本序列，并利用所得的序列表示完成文本分类。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 0,
          "explain": "文本分类是根据一段文本预测其所属类别的任务。循环神经网络可以将有序的词向量序列映射为固定维数的特征表示。",
          "steps": [
            "给定词向量序列 $(x_1,\\ldots,x_T)$，递推计算 $h_t=f_\\theta(h_{t-1},x_t)$。可以取末时刻隐藏状态 $z=h_T$，也可取各有效位置的平均值 $z=T^{-1}\\sum_t h_t$。",
            "设 $W,b$ 为分类层参数，通过 $p=\\operatorname{softmax}(Wz+b)$ 得到类别概率向量，取 $\\hat y=\\arg\\max_c p_c$ 作为预测类别。"
          ],
          "section": 1,
          "id": "7-6",
          "hw": 7,
          "idx": 5
        }
      ]
    },
    {
      "id": 8,
      "title": "多头注意力与泛化",
      "questions": [
        {
          "lecture": 8,
          "tag": "多头自注意力的投影矩阵与参数量",
          "type": "计算",
          "q": "设 Transformer 编码器的自注意力层输入为 $X\\in\\mathbb R^{T\\times1000}$，每一行是一个位置的特征向量。该层有 8 个注意力头，每头的查询向量和键向量各为 256 维，值向量为 100 维。将各头输出拼接后投影至 1000 维。若各头投影权重独立且不计偏置，求各投影矩阵的尺寸，并选出该层的权重总数。",
          "options": [
            "612,000",
            "4,896,000",
            "5,696,000",
            "5,701,896"
          ],
          "answer": 2,
          "explain": "多头自注意力的可训练权重包括每个头的查询、键、值投影矩阵和拼接后的输出投影矩阵。序列长度 $T$ 影响中间结果的尺寸，不影响投影参数量。",
          "steps": [
            "对任意一头，$Q=XW^Q$，$K=XW^K$，$V=XW^V$。投影矩阵 $W^Q,W^K$ 的尺寸均为 $1000\\times256$，$W^V$ 的尺寸为 $1000\\times100$。投影结果 $Q,K,V$ 的尺寸分别为 $T\\times256,T\\times256,T\\times100$。",
            "每头的权重数为 $1000(256+256+100)=612\\,000$。将 8 个头的同类投影矩阵按列拼接，三组矩阵尺寸依次为 $1000\\times2048$、$1000\\times2048$、$1000\\times800$，共 $4\\,896\\,000$ 个权重。",
            "每头输出为 $\\operatorname{softmax}(QK^\\top/\\sqrt{256})V$，其中 Softmax 按行计算。注意力权重矩阵为 $T\\times T$，各头输出为 $T\\times100$。拼接后为 $T\\times800$，故输出投影矩阵 $W^O$ 为 $800\\times1000$。",
            "总权重数为 $4\\,896\\,000+800\\,000=5\\,696\\,000$。若四类投影都计入偏置，则需另加 $8(256+256+100)+1000=5896$ 个参数，合计 $5\\,701\\,896$。"
          ],
          "section": 10,
          "id": "8-1",
          "hw": 8,
          "idx": 0
        },
        {
          "lecture": 10,
          "tag": "贝叶斯误差与最优分类规则",
          "type": "判断",
          "q": "在 0–1 损失下，即使已知真实的类别后验概率，也不存在能达到贝叶斯误差的分类规则。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "贝叶斯误差是在给定数据分布和 0–1 损失下，所有分类规则所能达到的最小期望错误率。选择后验概率最大的类别即可达到这一最小值。",
          "steps": [
            "固定输入 $x$，若预测为类别 $c$，则条件错误率为 $1-P(y=c\\mid x)$。因此 $h_B(x)\\in\\arg\\max_c P(y=c\\mid x)$ 使条件错误率最小。若存在并列最大值，任选其中一类即可。",
            "对输入分布取期望，得到贝叶斯误差 $E_B=\\mathbb E_X[1-\\max_c P(y=c\\mid X)]$。有限样本下通常需要估计真实后验，这会影响实际分类器的误差。"
          ],
          "section": 4,
          "id": "8-2",
          "hw": 8,
          "idx": 1
        },
        {
          "lecture": 10,
          "tag": "经验风险最小化与超额风险",
          "type": "判断",
          "q": "在同一假设空间 $\\mathcal H$ 内，设 $\\hat h$ 最小化经验风险 $\\widehat E(h)$，$h^*$ 最小化泛化误差 $E(h)$，两者均存在。仅由这些条件无法确定 $E(\\hat h)$ 和 $E(h^*)$ 之间的任何大小关系。",
          "options": [
            "正确",
            "错误"
          ],
          "answer": 1,
          "explain": "泛化误差是总体期望损失，经验风险是训练样本上的平均损失。由于 $h^*$ 在 $\\mathcal H$ 内使泛化误差最小，必有 $E(h^*)\\le E(\\hat h)$。二者之差 $E(\\hat h)-E(h^*)$ 称为相对于该假设空间的超额风险。",
          "steps": [
            "记 $\\epsilon=\\sup_{h\\in\\mathcal H}|E(h)-\\widehat E(h)|$，即经验风险与泛化误差的绝对偏差在假设空间中的上确界。若 $\\epsilon$ 有限，则每个假设的两种风险相差至多 $\\epsilon$。",
            "分别对 $\\hat h$ 和 $h^*$ 应用这一界，再利用 $\\widehat E(\\hat h)\\le\\widehat E(h^*)$，可得$$\\begin{aligned}E(\\hat h)&\\le\\widehat E(\\hat h)+\\epsilon\\\\&\\le\\widehat E(h^*)+\\epsilon\\\\&\\le E(h^*)+2\\epsilon.\\end{aligned}$$",
            "故 $0\\le E(\\hat h)-E(h^*)\\le2\\epsilon$。在 0–1 损失下，若 $\\epsilon=0.02$，则 $\\hat h$ 的泛化错误率至多比该假设空间内的最优值高 4 个百分点。"
          ],
          "section": 3,
          "id": "8-3",
          "hw": 8,
          "idx": 2
        }
      ]
    },
    {
      "id": 9,
      "title": "图、分类树与混合模型",
      "questions": [
        {
          "lecture": 11,
          "tag": "加权图与拉普拉斯矩阵",
          "type": "计算",
          "q": "7 个节点的无向图没有自环。用 $(i,j,w)$ 表示一条权重为 $w$ 的边，全部边为 $(1,2,3)$、$(1,4,2)$、$(1,6,1)$、$(2,3,4)$、$(2,4,5)$、$(3,4,3)$、$(3,7,1)$、$(4,5,2)$、$(5,6,3)$、$(5,7,3)$、$(6,7,4)$。求度矩阵 $D$、规范邻接矩阵 $M$（按第 11 讲定义）和图拉普拉斯矩阵 $L$。其中 $(D_{44},M_{12},L_{24})$ 是哪一组？",
          "options": [
            "$(4,0.5000,-5)$",
            "$(12,0.5000,-5)$",
            "$(12,0.3536,-5)$",
            "$(12,0.5000,5)$"
          ],
          "answer": 1,
          "explain": "加权度 $d_i$ 等于顶点 $i$ 所有关联边的权重之和。第 11 讲第 55 页定义规范邻接矩阵为 $M=D^{-1}A$，即将邻接矩阵 $A$ 的第 $i$ 行除以 $d_i$。图拉普拉斯矩阵为 $L=D-A$。",
          "steps": [
            "把每个权重同时写入 $A_{ij}$ 和 $A_{ji}$，其余位置填零。每行求和得到加权度。例如 $d_4=2+5+3+2=12$。于是 $D=\\operatorname{diag}(6,12,8,12,8,8,8)$。",
            "由 $d_1=6$、$d_2=12$ 可得 $M_{12}=3/6=0.5$、$M_{21}=3/12=0.25$。因此即使 $A$ 对称，$M$ 也未必对称。各元素保留四位小数得到 $$M\\approx \\begin{pmatrix}0&.5000&0&.3333&0&.1667&0\\\\.2500&0&.3333&.4167&0&0&0\\\\0&.5000&0&.3750&0&0&.1250\\\\.1667&.4167&.2500&0&.1667&0&0\\\\0&0&0&.2500&0&.3750&.3750\\\\.1250&0&0&0&.3750&0&.5000\\\\0&0&.1250&0&.3750&.5000&0\\end{pmatrix}.$$",
            "普通拉普拉斯矩阵为 $L=D-A$，例如 $L_{24}=0-5=-5$。完整结果为$$L=\\begin{pmatrix}6&-3&0&-2&0&-1&0\\\\-3&12&-4&-5&0&0&0\\\\0&-4&8&-3&0&0&-1\\\\-2&-5&-3&12&-2&0&0\\\\0&0&0&-2&8&-3&-3\\\\-1&0&0&0&-3&8&-4\\\\0&0&-1&0&-3&-4&8\\end{pmatrix}.$$",
            "验证 $\\sum_i d_i=2\\times31=62$。矩阵 $M$ 的行和为 1（舍入前），$L$ 对称且行和为 0。若题目明确要求对称规范化，使用 $S=D^{-1/2}AD^{-1/2}$，此时 $S_{12}=3/\\sqrt{6\\times12}\\approx0.3536$。"
          ],
          "section": 8,
          "id": "9-1",
          "hw": 9,
          "idx": 0
        },
        {
          "lecture": 9,
          "tag": "分类树的条件基尼指数",
          "type": "计算",
          "q": "八条样本按 $(A,B,\\text{类别})$ 记录为 $(3.5,4,H)$、$(2,4,H)$、$(9.1,4.5,L)$、$(2,6,H)$、$(1.5,7,H)$、$(7,6.5,H)$、$(2.1,2.5,L)$、$(8,4,L)$。分别取每个属性相邻不同值的中点作为阈值，按“小于等于”和“大于”分组。哪种根节点划分的条件基尼指数最低？",
          "options": [
            "$A\\le2.05$",
            "$B\\le5.25$",
            "$A\\le7.5$",
            "$A\\le8.55$"
          ],
          "answer": 2,
          "explain": "条件基尼指数是各子节点基尼指数按样本比例计算的加权平均。以 $A\\le7.5$ 划分，右节点有两个 L 类样本，左节点有五个 H 类样本和一个 L 类样本。加权结果为 $5/24$，在全部候选划分中最小。",
          "steps": [
            "节点内有 $h$ 条 H 和 $l$ 条 L 时，基尼指数为 $G(h,l)=1-(h/(h+l))^2-(l/(h+l))^2=2hl/(h+l)^2$。仅含一类样本的节点基尼指数为 0。划分后，条件基尼指数为 $(n_\\text{左}G_\\text{左}+n_\\text{右}G_\\text{右})/8$。",
            "按 A 排序，依次尝试所有相邻不同值的中点。每组用 $(h,l)$ 记数，最后一列是加权结果。$$\\begin{array}{c|cc|c} A\\text{ 阈值}&\\text{左}&\\text{右}&G\\\\\\hline 1.75&(1,0)&(4,3)&3/7\\\\2.05&(3,0)&(2,3)&3/10\\\\2.80&(3,1)&(2,2)&7/16\\\\5.25&(4,1)&(1,2)&11/30\\\\7.50&(5,1)&(0,2)&5/24\\\\8.55&(5,2)&(0,1)&5/14\\end{array}$$",
            "对 B 重复相同的计算。$$\\begin{array}{c|cc|c} B\\text{ 阈值}&\\text{左}&\\text{右}&G\\\\\\hline 3.25&(0,1)&(5,2)&5/14\\\\4.25&(2,2)&(3,1)&7/16\\\\5.25&(2,3)&(3,0)&3/10\\\\6.25&(3,3)&(2,0)&3/8\\\\6.75&(4,3)&(1,0)&3/7\\end{array}$$",
            "复核 A 的最优行。左侧 $G(5,1)=10/36=5/18$，右侧 $G(0,2)=0$，所以 $\\frac68\\frac5{18}+\\frac28\\times0=\\frac5{24}$，比 B 的最低值 $3/10$ 更小。",
            "对 A 而言，所有 $7\\le s<8$ 的阈值都给出同样的划分。按取中点的约定，报告 $s=(7+8)/2=7.5$。"
          ],
          "section": 4,
          "id": "9-2",
          "hw": 9,
          "idx": 1
        },
        {
          "lecture": 12,
          "tag": "伯努利混合模型与 EM",
          "type": "计算",
          "q": "设 $N$ 个独立二值观测来自两个伯努利分量的混合模型。隐变量 $z_n\\in\\{1,2\\}$ 表示分量编号，$P(z_n=k)=\\pi_k$，$P(x_n=1\\mid z_n=k)=\\theta_k$。已知 E 步得到的责任度 $\\gamma_{nk}=P(z_n=k\\mid x_n)$。记 $N_k=\\sum_n\\gamma_{nk}>0$、$S_k=\\sum_n\\gamma_{nk}x_n$，求 M 步的参数更新公式。",
          "options": [
            "$\\pi_k=N_k/N,\\quad\\theta_k=S_k/N_k$",
            "$\\pi_k=N_k/N,\\quad\\theta_k=S_k/N$",
            "$\\pi_k=S_k/N,\\quad\\theta_k=N_k/N$",
            "$\\pi_k=1/2,\\quad\\theta_k=S_k/N_k$"
          ],
          "answer": 0,
          "explain": "责任度是给定观测后样本来自各分量的后验概率。$N_k$ 是分量 $k$ 的期望样本数，$S_k$ 是其中取值为 1 的期望样本数。最大化期望完整数据对数似然得到 $\\pi_k=N_k/N$、$\\theta_k=S_k/N_k$。",
          "steps": [
            "初始化 $\\pi_k>0$、$\\pi_1+\\pi_2=1$ 和两个不同的成功概率 $0<\\theta_k<1$。分量 $k$ 的条件概率质量为 $b_{nk}=\\theta_k^{x_n}(1-\\theta_k)^{1-x_n}$。",
            "E 步用当前参数和贝叶斯公式计算责任度。$$\\gamma_{nk}=\\frac{\\pi_k b_{nk}}{\\pi_1 b_{n1}+\\pi_2 b_{n2}}.$$例如 $\\pi_1=\\pi_2=0.5$、$\\theta_1=0.8$、$\\theta_2=0.2$。观测到 $x_n=1$ 时，两分量的责任度分别为 0.8 和 0.2。",
            "M 步将责任度固定。期望完整数据对数似然为$$Q=\\sum_{k=1}^2\\left[N_k\\log\\pi_k+S_k\\log\\theta_k+(N_k-S_k)\\log(1-\\theta_k)\\right].$$",
            "对 $\\theta_k$ 求导并令 $S_k/\\theta_k-(N_k-S_k)/(1-\\theta_k)=0$，得到 $\\theta_k^{\\rm new}=S_k/N_k$。对权重加约束 $\\sum_k\\pi_k=1$，由 $N_k/\\pi_k=\\lambda$ 得 $\\lambda=\\sum_kN_k=N$，所以 $\\pi_k^{\\rm new}=N_k/N$。重复 E 和 M 步直到对数似然变化足够小。",
            "若 $N_k=0$，可重新初始化该分量。每个样本只有一次二值观测时，边缘分布仅由 $\\pi_1\\theta_1+\\pi_2\\theta_2$ 决定。多组参数可给出相同的观测分布，模型参数不可辨识。"
          ],
          "section": 7,
          "id": "9-3",
          "hw": 9,
          "idx": 2
        }
      ]
    },
    {
      "id": 10,
      "title": "表示学习与强化学习",
      "questions": [
        {
          "tag": "自监督表示学习",
          "q": "自监督表示学习是否必须使用人工标注的训练标签？",
          "options": [
            "必须",
            "不必"
          ],
          "answer": 1,
          "explain": "自监督表示学习从原始数据本身构造预测目标，用这些目标训练表示函数。监督信号可以由数据自动生成。",
          "steps": [
            "设 $x$ 为原始样本，$g(x)$ 为经过变换的输入，$t(x)$ 为从原样本中提取的目标。模型通过最小化 $\\ell(f_\\theta(g(x)),t(x))$ 学习参数 $\\theta$。",
            "在掩码语言模型中，$g(x)$ 是部分位置被掩蔽的序列，$t(x)$ 是相应位置的原始词元。原始序列即可提供目标。后续针对特定任务的微调可以另用人工标签。"
          ],
          "lecture": 13,
          "type": "判断",
          "section": 2,
          "id": "10-1",
          "hw": 10,
          "idx": 0
        },
        {
          "tag": "监督表示学习与特征迁移",
          "q": "以特定任务的人工标签为监督信号，是否能保证学到与该任务无关、适用于所有下游任务的通用表示？",
          "options": [
            "能保证",
            "不能保证"
          ],
          "answer": 1,
          "explain": "监督表示学习依据任务标签优化特征表示。下游任务是使用该表示完成的后续预测任务，其所需信息可能与原任务不同。",
          "steps": [
            "设 $z=f_\\theta(x)$ 是输入的表示，$g_\\phi(z)$ 是分类器输出。训练目标 $\\frac1N\\sum_n\\ell(g_\\phi(f_\\theta(x_n)),y_n)$ 衡量对原标签 $y_n$ 的预测误差。",
            "设 $x=(x_1,x_2)$，两分量独立且均为等概率的二值变量。若原任务为预测 $y=x_1$，则取 $z=x_1$ 即可准确分类。",
            "若下游任务为预测 $x_2$，由于 $x_2$ 与 $z$ 独立，仅凭 $z$ 的最小分类错误率为 $1/2$。原任务上的最优表示未必保留另一任务所需的信息。"
          ],
          "lecture": 13,
          "type": "判断",
          "section": 2,
          "id": "10-2",
          "hw": 10,
          "idx": 1
        },
        {
          "tag": "概率主成分分析（PPCA）",
          "q": "给定已估计参数且噪声方差为正的概率主成分分析模型，能否从模型分布中抽取训练集以外的新样本？",
          "options": [
            "可以",
            "不可以"
          ],
          "answer": 0,
          "explain": "概率主成分分析是一种线性高斯潜变量模型。它通过低维潜变量的线性变换与独立高斯噪声定义观测的概率分布。",
          "steps": [
            "令观测维数为 $D$，潜变量维数为 $d<D$。独立抽取 $z\\sim\\mathcal N(0,I_d)$ 和 $\\varepsilon\\sim\\mathcal N(0,\\sigma^2I_D)$，其中 $\\sigma^2>0$。",
            "给定均值 $\\mu$ 和载荷矩阵 $W\\in\\mathbb R^{D\\times d}$，令 $x=\\mu+Wz+\\varepsilon$。由高斯分布的线性变换与独立性，$x\\sim\\mathcal N(\\mu,WW^\\top+\\sigma^2I_D)$。",
            "该分布具有连续密度，新样本与有限训练集中的任一样本完全相同的概率为零。"
          ],
          "lecture": 13,
          "type": "判断",
          "section": 7,
          "id": "10-3",
          "hw": 10,
          "idx": 2
        },
        {
          "tag": "变分自编码器的重参数化",
          "q": "变分自编码器（VAE）的编码器给出 $\\mu$ 和 $\\sigma>0$。取与编码器参数独立的 $\\varepsilon\\sim\\mathcal N(0,1)$，令 $z=\\mu+\\sigma\\varepsilon$。能否据此将依赖 $z$ 的可微损失对 $\\mu$ 和 $\\sigma$ 的梯度反向传播到编码器？",
          "options": [
            "可以",
            "不可以"
          ],
          "answer": 0,
          "explain": "重参数化将随机变量表示为网络参数与独立噪声的可微函数。固定一次抽取的噪声，便能利用链式法则计算该样本对应的梯度。",
          "steps": [
            "由高斯分布的仿射变换，$\\mathbb E[z]=\\mu$，$\\operatorname{Var}(z)=\\sigma^2$，故 $z\\sim\\mathcal N(\\mu,\\sigma^2)$。重参数化保持了目标分布。",
            "固定 $\\varepsilon$ 时，$\\partial z/\\partial\\mu=1$、$\\partial z/\\partial\\sigma=\\varepsilon$。若 $g=\\partial L/\\partial z$，则通过 $z$ 这一项对均值和标准差的梯度贡献分别为 $g$ 与 $g\\varepsilon$。",
            "若编码器输出对数方差 $v=\\log\\sigma^2$，则 $\\sigma=\\exp(v/2)$，相应的梯度贡献为 $g\\varepsilon\\sigma/2$。"
          ],
          "lecture": 13,
          "type": "判断",
          "section": 10,
          "id": "10-4",
          "hw": 10,
          "idx": 3
        },
        {
          "tag": "强化学习与环境模型",
          "q": "在马尔可夫决策过程（MDP）中，强化学习是否必须预先知道完整的状态转移概率和奖励规律才能学习策略？",
          "options": [
            "必须",
            "不必"
          ],
          "answer": 1,
          "explain": "强化学习通过与环境交互学习使期望累计回报较大的策略。无模型强化学习可以直接用观测到的转移样本更新价值函数或策略。",
          "steps": [
            "转移样本 $(s,a,r,s')$ 表示在状态 $s$ 执行动作 $a$ 后，获得即时奖励 $r$ 并进入状态 $s'$。动作价值函数 $Q^\\pi(s,a)$ 表示先执行 $a$、随后遵循策略 $\\pi$ 的期望折扣回报。",
            "Q 学习（Q-learning）估计最优动作价值函数。对于非终止转移，以 $r+\\gamma\\max_{a'}Q(s',a')$ 为更新目标，其中 $\\gamma$ 为折扣因子。",
            "给定学习率 $\\alpha$，更新式为 $Q(s,a)\\leftarrow Q(s,a)+\\alpha[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)]$。该式使用一次实际转移，无须给出环境的完整概率模型。"
          ],
          "lecture": 14,
          "type": "判断",
          "section": 7,
          "id": "10-5",
          "hw": 10,
          "idx": 4
        },
        {
          "tag": "基于价值的方法与策略梯度法",
          "q": "在基于价值的强化学习方法中，以表格型 Q 学习为例，算法直接更新下列哪一项？",
          "options": [
            "动作价值函数 $Q(s,a)$",
            "策略的动作概率 $\\pi_\\theta(a\\mid s)$"
          ],
          "answer": 0,
          "explain": "基于价值的方法通过估计价值函数确定动作选择规则。表格型 Q 学习直接更新状态与动作对应的价值估计。",
          "steps": [
            "贪心策略在状态 $s$ 选择 $a^*\\in\\arg\\max_a Q(s,a)$。当价值估计改变时，最大值对应的动作也可能改变。",
            "策略梯度法将策略直接参数化为 $\\pi_\\theta(a\\mid s)$，并按照期望回报对参数 $\\theta$ 的梯度调整策略。这与根据价值估计推导贪心策略的更新方式不同。"
          ],
          "lecture": 14,
          "type": "判断",
          "section": 10,
          "id": "10-6",
          "hw": 10,
          "idx": 5
        },
        {
          "tag": "策略梯度的蒙特卡洛估计",
          "q": "用策略 $\\pi_\\theta$ 独立采样 $K$ 条轨迹 $\\tau_i$，将观测到的状态、动作和回报全部视为常量。设初始分布、环境转移和奖励函数均不依赖 $\\theta$。为何直接对样本平均回报求导得到零，而期望回报的梯度可能非零？",
          "options": [
            "任何策略的期望回报都是常数",
            "固定样本后，求导时忽略了各条轨迹出现的概率会随策略参数改变",
            "样本数太少，增大 $K$ 就能使固定回报的导数变为非零"
          ],
          "answer": 1,
          "explain": "策略梯度是期望回报对策略参数的梯度。固定采样结果后，每个观测回报都是常数，直接求导会忽略策略参数对轨迹分布的影响。",
          "steps": [
            "令 $R(\\tau)$ 为轨迹 $\\tau$ 的累计回报。若求导时固定所有轨迹，则对任意样本数 $K\\ge1$ 都有 $\\nabla_\\theta[\\frac1K\\sum_{i=1}^K R(\\tau_i)]=0$。",
            "对于有限离散轨迹空间，设轨迹概率 $p_\\theta(\\tau)$ 可微，正概率轨迹集合与参数无关。对正概率项使用 $\\nabla p=p\\nabla\\log p$，得到$$\\begin{aligned}V(\\theta)&=\\sum_\\tau p_\\theta(\\tau)R(\\tau),\\\\\\nabla_\\theta V&=\\sum_\\tau R(\\tau)\\nabla_\\theta p_\\theta(\\tau)\\\\&=\\mathbb E_{\\tau\\sim p_\\theta}\\!\\left[R(\\tau)\\nabla_\\theta\\log p_\\theta(\\tau)\\right].\\end{aligned}$$",
            "设初始状态分布为 $\\rho_0$，环境转移概率为 $P$。轨迹概率为 $p_\\theta(\\tau)=\\rho_0(s_0)\\prod_t\\pi_\\theta(a_t\\mid s_t)P(s_{t+1}\\mid s_t,a_t)$。对数求导后，仅策略项依赖参数。$$\\nabla_\\theta\\log p_\\theta(\\tau)=\\sum_t\\nabla_\\theta\\log\\pi_\\theta(a_t\\mid s_t).$$",
            "用当前策略独立采样的轨迹估计这一期望，得到蒙特卡洛策略梯度估计量。$$\\widehat{\\nabla_\\theta V}=\\frac1K\\sum_{i=1}^K R(\\tau_i)\\sum_t\\nabla_\\theta\\log\\pi_\\theta(a_{i,t}\\mid s_{i,t}).$$",
            "例如，单步决策中 $a\\in\\{0,1\\}$，$P_\\theta(a=1)=p=1/(1+e^{-\\theta})$，奖励 $r=a$。若观测动作依次为 $1,0,1$，固定样本平均回报 $2/3$ 的导数为 0。真实期望回报为 $p$，其导数为 $p(1-p)$，在 $\\theta=0$ 处等于 $1/4$。"
          ],
          "lecture": 14,
          "type": "计算",
          "section": 10,
          "id": "10-7",
          "hw": 10,
          "idx": 6
        }
      ]
    }
  ]
};
