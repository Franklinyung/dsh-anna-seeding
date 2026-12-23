import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const SKILL_NAME = 'anna-archive-seeding'
const skillContent = readFileSync(new URL('./SKILL.md', import.meta.url), 'utf8')
const packageDir = fileURLToPath(new URL('.', import.meta.url))

export const name = 'anna-archive-seeding'
export const inject = ['skills']

export function apply(ctx) {
  ctx.effect(() => ctx.skills.register({
    name: SKILL_NAME,
    description:
      "Anna's Archive seeding: load this deployment skill, read its bundled guide, and set up a cross-platform seeding workspace. The user chooses the disk and actual data cap first; the guide covers setup, capacity phases, endangered/dead seed policy, a direct/no-proxy client default, the site's space-budget selector, monitoring, and handoff. 安娜的档案做种部署：先让用户决定磁盘与实际数据上限，再按内置指南配置客户端、Web UI、做种阶段、死种策略、默认代理直连、站点按空间选种、监控和交接。",
    whenToUse:
      "Use when the user wants to deploy, configure, or operate an Anna's Archive seeding environment, including choosing capacity, setting up qBittorrent, adding endangered seeds, or planning the dead-seed phase. 用户想做 Anna's Archive 做种环境部署、容量规划、客户端设置、选种或死种管理时使用。",
    source: 'runtime',
    invocation: {
      modelInvocable: true,
      userInvocable: true,
    },
    resourceBase: {
      kind: 'directory',
      path: packageDir,
    },
    content: skillContent,
  }), 'anna-archive-seeding: register runtime skill')
}
