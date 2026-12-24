// Project data configuration file
// Used to manage data for the project display page

export interface Project {
	id: string;
	title: string;
	description: string;
	image: string;
	category: "web" | "mobile" | "desktop" | "other";
	techStack: string[];
	status: "completed" | "in-progress" | "planned";
	liveDemo?: string;
	sourceCode?: string;
	visitUrl?: string;
	startDate: string;
	endDate?: string;
	featured?: boolean;
	tags?: string[];
	showImage?: boolean;
}

export const projectsData: Project[] = [
  {
    "id": "glass",
    "title": "星夜花窗",
    "description": "用六层曲线画一棵圣诞树，点亮星光，寄出一张会下雪的贺卡。",
    "image": "/glass.webp",
    "category": "web",
    "techStack": [
      "JavaScript",
      "Canvas",
      "MATLAB"
    ],
    "status": "completed",
    "liveDemo": "/tree.html",
    "visitUrl": "/posts/glass/",
    "startDate": "2026-12-24",
    "featured": true,
    "tags": [
      "互动",
      "MATLAB",
      "圣诞节"
    ]
  },
  {
    "id": "test",
    "title": "Test · 旋轮线实验",
    "description": "改变圆的半径和笔尖位置，看看一条线能画出多少种花。",
    "image": "/roulette.webp",
    "category": "web",
    "techStack": [
      "JavaScript",
      "Canvas"
    ],
    "status": "completed",
    "liveDemo": "/test.html",
    "visitUrl": "/posts/test/",
    "startDate": "2026-12-24",
    "featured": true,
    "tags": [
      "互动",
      "数学",
      "测试"
    ]
  }
];

// Get project statistics
export const getProjectStats = () => {
	const total = projectsData.length;
	const completed = projectsData.filter((p) => p.status === "completed").length;
	const inProgress = projectsData.filter(
		(p) => p.status === "in-progress",
	).length;
	const planned = projectsData.filter((p) => p.status === "planned").length;

	return {
		total,
		byStatus: {
			completed,
			inProgress,
			planned,
		},
	};
};

// Get projects by category
export const getProjectsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return projectsData;
	}
	return projectsData.filter((p) => p.category === category);
};

// Get featured projects
export const getFeaturedProjects = () => {
	return projectsData.filter((p) => p.featured);
};

// Get all tech stacks
export const getAllTechStack = () => {
	const techSet = new Set<string>();
	projectsData.forEach((project) => {
		project.techStack.forEach((tech) => {
			techSet.add(tech);
		});
	});
	return Array.from(techSet).sort();
};
