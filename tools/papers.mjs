// List publications within each year in display order. Set featured to show on the home page.
export const papers = [
  {
    year: 2027, type: 'conference', label: 'ICLR', featured: true, accepted: true,
    title: 'Cost-Aware Adaptive Conformal Inference for Runtime Assurance in Dynamic Environments',
    authors: 'Taoran Wu, Jingduo Pan, Luke Ong, Bai Xue',
    venue: 'International Conference on Learning Representations', arxiv: '2605.24463'
  },
  {
    year: 2026, type: 'journal', label: 'IEEE TAC', featured: true,
    title: 'Controlled Reach-Avoid Set Computation for Discrete-Time Polynomial Systems via Convex Optimization',
    authors: 'Taoran Wu, Yiling Xue, Dejin Ren, Arvind Easwaran, Martin Fränzle, Bai Xue',
    venue: 'IEEE Transactions on Automatic Control',
    doi: '10.1109/TAC.2026.3740650', arxiv: '2506.06679'
  },
  {
    year: 2026, type: 'conference', label: 'ICML',
    title: 'Stochastic Minimum-Cost Reach-Avoid Reinforcement Learning',
    authors: 'Jingduo Pan, Taoran Wu, Yiling Xue, Bai Xue',
    venue: 'International Conference on Machine Learning',
    url: 'https://proceedings.mlr.press/v306/pan26n.html', arxiv: '2605.11975'
  },
  {
    year: 2026, type: 'conference', label: 'HSCC', featured: true,
    title: 'PAC Finite-Time Safety Guarantees for Stochastic Systems with Unknown Disturbance Distributions',
    authors: 'Taoran Wu, Dominik Wagner, Luke Ong, Bai Xue',
    venue: 'ACM International Conference on Hybrid Systems: Computation and Control',
    doi: '10.1145/3801146.3805678', arxiv: '2603.01918'
  },
  {
    year: 2026, type: 'conference', label: 'IFAC',
    title: 'Convex Computations for Controlled Safety Invariant Sets of Black-Box Discrete-Time Dynamical Systems',
    authors: 'Taoran Wu, Yiling Xue, Jingduo Pan, Dejin Ren, Arvind Easwaran, Bai Xue',
    venue: 'IFAC World Congress',
    arxiv: '2504.01638'
  },
  {
    year: 2026, type: 'journal', label: 'SCP', coFirst: true,
    title: 'PyBDR: Design and Usage of a Toolkit for Set-Boundary Based Reachability Analysis',
    authors: 'Taoran Wu, Jianqiang Ding, Zhen Liang, Shankar A. Deka, Bai Xue',
    venue: 'Science of Computer Programming',
    doi: '10.1016/j.scico.2026.103498',
    docs: 'https://asag-iscas.github.io/docs.pybdr/'
  },
  {
    year: 2026, type: 'conference', label: 'AAAI', coFirst: true,
    title: 'Efficient Verification and Falsification of ReLU Neural Barrier Certificates',
    authors: 'Dejin Ren, Yiling Xue, Taoran Wu, Bai Xue',
    venue: 'AAAI Conference on Artificial Intelligence',
    doi: '10.1609/aaai.v40i42.40890'
  },
  {
    year: 2026, type: 'journal', label: 'SCL',
    title: 'Converse Barrier Certificates for Finite-Time Safety Verification of Continuous-Time Perturbed Deterministic Systems',
    authors: 'Yonghan Li, Chenyu Wu, Taoran Wu, Shijie Wang, Bai Xue',
    venue: 'Systems & Control Letters',
    doi: '10.1016/j.sysconle.2026.106357'
  },
  {
    year: 2026, type: 'chapter', label: 'Springer',
    title: 'Provable Reach-Avoid Controllers Synthesis for Deterministic Discrete-Time Systems Based on Convex Computations of Controlled Reach-Avoid Sets',
    authors: 'Jianqiang Ding, Taoran Wu, Yuping Qian, Lijun Zhang, Shankar A. Deka, Bai Xue',
    venue: 'Design and Verification of Cyber-Physical Systems: From Theory to Applications',
    doi: '10.1007/978-3-032-16855-9_10'
  },
  {
    year: 2026, type: 'preprint', label: 'arXiv',
    title: 'PAC Infinite-Time Safety Guarantees for Stochastic Systems with Unknown Probabilistic Distributions',
    authors: 'Taoran Wu, C.-H. Luke Ong, Bai Xue',
    venue: 'arXiv', arxiv: '2611.28676'
  },
  {
    year: 2026, type: 'preprint', label: 'arXiv',
    title: 'Anytime-Valid Runtime Monitoring of Learned Barrier Certificates',
    authors: 'Zhipeng Cao, Taoran Wu, Weiru Cui, Luke Ong, Bai Xue',
    venue: 'arXiv', arxiv: '2610.27726'
  },
  {
    year: 2026, type: 'preprint', label: 'Preprints',
    title: 'Statistical Certification of Neural Barrier Functions for Invariance and Reach-Avoidance in Learning-Enabled Systems',
    authors: 'Zhipeng Cao, Nikolaus Vertovec, Luke Ong, Taoran Wu, Bai Xue',
    venue: 'Preprints.org', url: 'https://www.preprints.org/manuscript/202610.2109'
  },
  {
    year: 2025, type: 'journal', label: 'NN', coFirst: true,
    title: 'BIRDNN: Behavior-Imitation Based Repair for Deep Neural Networks',
    authors: 'Zhen Liang, Taoran Wu, Changyuan Zhao, Wanwei Liu, Bai Xue, Wenjing Yang, Ji Wang, Wanrong Huang',
    venue: 'Neural Networks',
    doi: '10.1016/j.neunet.2024.106949'
  },
  {
    year: 2025, type: 'conference', label: 'IJCNN',
    title: 'UR4NNV: Neural Network Verification, Under-approximation Reachability Works!',
    authors: 'Zhen Liang, Taoran Wu, Ran Zhao, Bai Xue, Ji Wang, Wenjing Yang, Shaojun Deng, Wanwei Liu',
    venue: 'International Joint Conference on Neural Networks',
    doi: '10.1109/IJCNN64981.2025.11229082'
  },
  {
    year: 2025, type: 'conference', label: 'CCC',
    title: 'Reach-Avoid Verification for Discrete-Time Systems via k-inductive Principle',
    authors: 'Dejin Ren, Taoran Wu, Ji Wang, Bai Xue',
    venue: 'Chinese Control Conference',
    doi: '10.23919/CCC64809.2025.11179053'
  },
  {
    year: 2025, type: 'preprint', label: 'arXiv',
    title: 'PAC One-Step Safety Certification for Black-Box Discrete-Time Stochastic Systems',
    authors: 'Taoran Wu, Dominik Wagner, Jingduo Pan, Luke Ong, Arvind Easwaran, Bai Xue',
    venue: 'arXiv', arxiv: '2512.05549'
  },
  {
    year: 2024, type: 'conference', label: 'ACC',
    title: 'Reach-Avoid Analysis for Sampled-Data Systems with Measurement Uncertainties',
    authors: 'Taoran Wu, Dejin Ren, Shuyuan Zhang, Lei Wang, Bai Xue',
    venue: 'American Control Conference',
    doi: '10.23919/ACC60939.2024.10644778'
  },
  {
    year: 2024, type: 'conference', label: 'FM', featured: true, coFirst: true,
    title: 'PyBDR: Set-Boundary Based Reachability Analysis Toolkit in Python',
    authors: 'Jianqiang Ding, Taoran Wu, Zhen Liang, Bai Xue',
    venue: 'International Symposium on Formal Methods',
    doi: '10.1007/978-3-031-71177-0_10',
    docs: 'https://asag-iscas.github.io/docs.pybdr/'
  },
  {
    year: 2024, type: 'conference', label: 'CAV',
    title: 'Inner-Approximate Reachability Computation via Zonotopic Boundary Analysis',
    authors: 'Dejin Ren, Zhen Liang, Chenyu Wu, Jianqiang Ding, Taoran Wu, Bai Xue',
    venue: 'International Conference on Computer Aided Verification',
    doi: '10.1007/978-3-031-65633-0_14'
  },
  {
    year: 2024, type: 'conference', label: 'ACC',
    title: 'An Iterative Method for Computing Controlled Reach-Avoid Sets',
    authors: 'Dejin Ren, Taoran Wu, Bai Xue',
    venue: 'American Control Conference',
    doi: '10.23919/ACC60939.2024.10644417'
  },
  {
    year: 2024, type: 'journal', label: 'JOS',
    title: '深度神经网络修复策略综述', enTitle: 'Survey on Repair Strategies for Deep Neural Network',
    authors: '梁震, 刘万伟, 吴陶然, 薛白, 王戟, 杨文婧',
    enAuthors: 'Zhen Liang, Wanwei Liu, Taoran Wu, Bai Xue, Ji Wang, Wenjing Yang',
    venue: '软件学报', enVenue: 'Journal of Software',
    doi: '10.13328/j.cnki.jos.007061', url: 'https://rjxb.alljournals.cn/jos/article/pdf/7061'
  },
  {
    year: 2024, type: 'preprint', label: 'arXiv',
    title: 'A Framework for Safe Probabilistic Invariance Verification of Stochastic Dynamical Systems',
    authors: 'Taoran Wu, Yiqing Yu, Bican Xia, Ji Wang, Bai Xue',
    venue: 'arXiv', arxiv: '2404.09007'
  },
  {
    year: 2023, type: 'conference', label: 'CDC',
    title: 'Safe Probabilistic Invariance Verification for Stochastic Discrete-Time Dynamical Systems',
    authors: 'Yiqing Yu, Taoran Wu, Bican Xia, Ji Wang, Bai Xue',
    venue: 'IEEE Conference on Decision and Control',
    doi: '10.1109/CDC49753.2023.10383410'
  },
  {
    year: 2023, type: 'journal', label: 'FITEE',
    title: 'Towards Robust Neural Networks via a Global and Monotonically Decreasing Robustness Training Strategy',
    authors: 'Zhen Liang, Taoran Wu, Wanwei Liu, Bai Xue, Wenjing Yang, Ji Wang, Zhengbin Pang',
    venue: 'Frontiers of Information Technology & Electronic Engineering',
    doi: '10.1631/FITEE.2300059'
  },
  {
    year: 2023, type: 'journal', label: 'FST',
    title: '鲁棒神经网络的训练方法研究进展与前景', enTitle: 'Advances and Prospects of Training Methods for Robust Neural Networks',
    authors: '梁震, 刘万伟, 吴陶然, 任德金, 薛白',
    enAuthors: 'Zhen Liang, Wanwei Liu, Taoran Wu, Dejin Ren, Bai Xue',
    venue: '前瞻科技', enVenue: 'Science and Technology Foresight',
    doi: '10.3981/j.issn.2097-0781.2023.01.006',
    url: 'https://www.qianzhankeji.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=67'
  }
];
