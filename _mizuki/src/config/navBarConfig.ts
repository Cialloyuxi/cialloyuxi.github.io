import { LinkPreset, type NavBarConfig } from "../types/config";
export const navBarConfig: NavBarConfig = {
 links: [LinkPreset.Home, LinkPreset.Archive,
 {name:"作品",url:"/projects/",icon:"material-symbols:work-outline"},
 {name:"生活",url:"#",icon:"material-symbols:auto-stories-outline",children:
 ["摄影日记","体育运动","旅行经历","生活感想"].map(name=>({name,url:"/archive/?category="+encodeURIComponent(name)}))},
 {name:"个人简介",url:"/about/",icon:"material-symbols:person-outline"}]
};
