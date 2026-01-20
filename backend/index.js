const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Navigation matching the original site exactly
const navigation = [
  { 
    id: 'home', 
    label: '首页', 
    path: '/sy',
    submenu: []
  },
  { 
    id: 'about', 
    label: '关于我们', 
    path: '/gywm',
    submenu: [
      { id: 'intro', label: '研究院简介', path: '/gywm#smv_con_345_22' },
      { id: 'model', label: '建设模式', path: '/gywm#smv_con_346_17' },
      { id: 'org', label: '组织机制', path: '/gywm#smv_con_347_51' },
      { id: 'history', label: '大事记', path: '/gywm#smv_con_428_54' },
    ]
  },
  { 
    id: 'directions', 
    label: '方向与团队', 
    path: '/cggl',
    submenu: [
      { id: 'research-directions', label: '科研团队与研究方向', path: '/cggl' },
    ]
  },
  { 
    id: 'platform', 
    label: '技术平台', 
    path: '/jspt',
    submenu: []
  },
  { 
    id: 'center', 
    label: '转化中心', 
    path: '/zhzx',
    submenu: [
      { id: 'drug-target', label: '药物靶标协同创新中心', path: '/zhzx#smv_con_253_41' },
      { id: 'plant-synbio', label: '植物合成生物学转化中心', path: '/zhzx#smv_con_254_53' },
    ]
  },
  { 
    id: 'news', 
    label: '前沿动态', 
    path: '/qydt',
    submenu: []
  },
  { 
    id: 'recruit', 
    label: '招募招聘', 
    path: '/shzp',
    submenu: []
  },
];

const homePage = {
  hero: {
    backgroundColor: 'rgb(39, 78, 19)',
  },
  sections: [
    {
      type: 'banner',
    },
    {
      type: 'description',
    },
    {
      type: 'research-areas',
    },
    {
      type: 'progress',
    },
    {
      type: 'news',
    },
  ],
};

const footer = {
  copyright: '上海梧桐岛生命科学研究院',
  icp: '沪ICP备XXXXXXX号',
  address: '上海市上海市张江路88号R01楼3,5,6,层',
  email: 'sycamore@srils.ac.cn',
  phone: '+86-021-00000000',
  poweredBy: '本网站由阿里云提供云计算及安全服务',
  ipv6: '本网站支持 IPv6',
  wanwang: 'Powered by 万网',
  style: 'style1',
};

const aboutPage = {
  intro: {
    title: '研究院简介',
    image: '/images/58053663.png',
  },
  model: {
    title: '建设模式',
  },
  org: {
    title: '组织机制',
  },
  history: {
    title: '大事记',
  },
};

const directionsPage = {
  teams: [
    { 
      id: 'targeting', 
      name: '靶向生物大分子的技术和应用',
      leader: '徐彦辉',
      leaderTitle: '核心研究员',
      description: '复旦大学附属肿瘤医院研究员，生物医学研究院执行院长。博士生导师，新基石研究员，长江学者，杰青。获教育部自然科学一等奖（1/5），科学探索奖，谈家桢生命科学成就奖，入选“2021中国生命科学十大进展”，“中国2021年度重要医学进展”。',
      date: '2025-06-27'
    },
    { 
      id: 'animal', 
      name: '动物发育的分子调控',
      leader: '高亚威',
      leaderTitle: '核心研究员',
      description: '同济大学生命科学与技术学院教授，博士生导师。国家高层次人才青年项目，优青。担任科技部重点研发青年项目首席科学家，干细胞分会“青年杰出研究员”。获国家自然科学二等奖（2/5），教育部自然科学一等奖（3/9），上海市自然科学一等奖（3/5）。',
      date: '2025-06-27'
    },
    { 
      id: 'immune', 
      name: '免疫与疾病的分子调控',
      leader: '胡璐璐',
      leaderTitle: '研究员',
      description: '复旦大学生物医学研究院、附属肿瘤医院研究员，博士生导师。国家高层次人才（青年项目），上海市高层次人才（青年项目）。获教育部自然科学一等奖（2/5），重点研发项目（青年）首席。',
      date: '2025-06-27'
    },
    { 
      id: 'plant', 
      name: '植物发育的分子调控',
      leader: '姜博晨',
      leaderTitle: '核心研究员',
      description: '上海交通大学生命科学技术学院长聘副教授，博士生导师。2023海外优青。',
      date: '2025-06-27'
    },
  ],
};

const platformPage = {
  items: [
    { id: 'item1' },
    { id: 'item2' },
    { id: 'item3' },
  ],
};

const centerPage = {
  subsections: [
    { id: 'drug-target' },
    { id: 'plant-synbio' },
  ],
};

const newsPage = {
  news: [
    {
      id: 1,
      title: 'Nature | 上海梧桐岛生命科学研究院双聘教授徐彦辉团队揭示RNA聚合酶III转录起始动态过程',
      date: '2025-06-27',
      views: '430',
      link: '/newsinfo/8478584',
      image: '/images/58324932.png'
    },
    {
      id: 2,
      title: 'Science | 突破性进展：植物免疫受体激活新机制',
      date: '2025-05-15',
      views: '320',
      link: '/newsinfo/science-breakthrough',
      image: '/images/58492740.png'
    }
  ]
};

const recruitPage = {
  positions: [
    { id: 'position1' },
    { id: 'position2' },
    { id: 'position3' },
  ],
};

app.get('/api/navigation', (_req, res) => {
  res.json(navigation);
});

app.get('/api/home', (_req, res) => {
  res.json(homePage);
});

app.get('/api/footer', (_req, res) => {
  res.json(footer);
});

app.get('/api/about', (_req, res) => {
  res.json(aboutPage);
});

app.get('/api/directions', (_req, res) => {
  res.json(directionsPage);
});

app.get('/api/platform', (_req, res) => {
  res.json(platformPage);
});

app.get('/api/center', (_req, res) => {
  res.json(centerPage);
});

app.get('/api/news', (_req, res) => {
  res.json(newsPage);
});

app.get('/api/recruit', (_req, res) => {
  res.json(recruitPage);
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
