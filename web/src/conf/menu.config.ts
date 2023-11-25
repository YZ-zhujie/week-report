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
    name: '周汇报管理',
    url: 'weekReport',
    icon: '',
    defaultShow: true,
  },
  {
    name: '总排名管理',
    url: 'overallRank',
    icon: '',
    defaultShow: true,
  },
  {
    name: '随机选人',
    url: 'randomSelection',
    icon: '',
    defaultShow: true,
  },
  {
    name: '成员管理',
    url: 'member',
    icon: '',
    defaultShow: true,
  },
  {
    name: '投票记录',
    url: 'vote',
    icon: '',
    defaultShow: true,
  },
  {
    name: '个人中心',
    url: 'person',
    icon: 'bi bi-person-circle',
    defaultShow: true,
  },
];
