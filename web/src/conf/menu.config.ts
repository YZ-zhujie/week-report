import {BaseMenu} from "../entity/base-menu";

/**
 * 菜单配置
 */
export const menus: Array<BaseMenu> = [
  {
    name: '首页',
    url: 'dashboard',
    icon: 'bi bi-speedometer2',
    defaultShow: true,
  },
  {
    name: '个人中心',
    url: 'person',
    icon: 'bi bi-person-circle',
    defaultShow: true,
  },
];