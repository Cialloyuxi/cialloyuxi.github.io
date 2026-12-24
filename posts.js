// 添加内容只需在 entries 中加一项。文章用 body，互动项目用 url。
// id 用不重复的英文短名。栏目与标签会自动统计，示例见 README.md。
window.journal = {
  categories: ['代码画册', '实验日志', '体育运动', '旅行经历'],
  entries: [
    {
      id: 'glass', title: '星夜花窗', date: '2026-12-24',
      category: '代码画册', tags: ['互动', 'MATLAB', '圣诞节'],
      summary: '用六层曲线画一棵圣诞树，点亮星光，寄出一张会下雪的贺卡。',
      cover: 'glass.webp', url: 'tree.html', notes: true
    },
    {
      id: 'test', title: 'Test · 旋轮线实验', date: '2026-12-24',
      category: '实验日志', tags: ['互动', '数学', '测试'],
      summary: '改变圆的半径和笔尖位置，看看一条线能画出多少种花。',
      cover: 'roulette.webp', url: 'test.html'
    }
  ]
};
