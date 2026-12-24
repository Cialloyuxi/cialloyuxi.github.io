import type { AnnouncementConfig } from "../types/config";

// 公告栏配置
export const announcementConfig: AnnouncementConfig = {
	title: "现阶段的我", // 公告标题，填空使用i18n字符串Key.announcement
	content: "学习 AI，准备论文和美赛。预计 2027 年参加计算机考研。", // 公告内容
	closable: true, // 允许用户关闭公告
	link: {
		enable: true, // 启用链接
		text: "更多关于我", // 链接文本
		url: "/about/", // 链接 URL
		external: false, // 内部链接
	},
};
