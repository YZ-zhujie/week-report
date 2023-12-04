import {BaseMenu} from "../entity/base-menu";

/**
 * 菜单配置
 */
export const menus: Array<BaseMenu> = [
  // {
  //   name: '首页',
  //   url: 'dashboard',
  //   icon: 'bi bi-speedometer2',
  //   role: ['role_admin', 'role_old_user', 'role_user']
  // },
  {
    name: '周汇报管理',
    url: 'weekReport',
    icon: 'bi bi-calendar2-week-fill',
    role: ['role_admin', 'role_old_user', 'role_user']
  },
  {
    name: '总排名管理',
    url: 'overallRank',
    icon: 'bi bi-sort-down',
    role: ['role_admin', 'role_old_user', 'role_user']
  },
  {
    name: '成员管理',
    url: 'member',
    icon: 'bi bi-people-fill',
    role: ['role_admin', 'role_old_user']
  },
  {
    name: '投票记录',
    url: 'vote',
    icon: 'bi bi-list-ol',
    role: ['role_admin', 'role_old_user']
  },
  {
    name: '选人记录',
    url: 'randomSelection',
    icon: 'bi bi-person-check-fill',
    role: ['role_admin', 'role_old_user', 'role_user']
  },
  {
    name: '个人中心',
    url: 'personal',
    icon: 'bi bi-person-circle',
    role: ['role_admin', 'role_old_user', 'role_user']
  },
];
