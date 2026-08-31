import type { ArchiveEntry, Character, ChatMessage, Equipment, Item, Listing, Profession } from '@/domain/world'

export const professions: Array<{ name: Profession; role: string; mainStat: string; description: string }> = [
  { name: '近战', role: '前排输出', mainStat: '力量', description: '使用重型武器压制敌人，擅长近距离连续攻击。' },
  { name: '远程', role: '持续输出', mainStat: '敏捷', description: '保持安全距离，依靠精准射击稳定输出。' },
  { name: '辅助', role: '团队支援', mainStat: '精神', description: '提供护盾、回复与增益，保障队伍推进节奏。' },
  { name: '法术', role: '范围爆发', mainStat: '智力', description: '操控元素与符文，在战场制造范围伤害。' },
]

export const characters: Character[] = [
  { id: 'c1', name: '摸鱼骑士', profession: '近战', level: 58, power: 18760, gold: 328400, lastPlayed: '今天 10:42', avatar: '⚔' },
  { id: 'c2', name: '午后信使', profession: '远程', level: 35, power: 6420, gold: 86400, lastPlayed: '昨天 22:18', avatar: '➹' },
]

export const inventory: Item[] = [
  { id: 'i1', name: '沉眠巨剑', type: '武器', rarity: '史诗', level: 55, description: '锻造于旧王城地底的双手巨剑。', tradeable: false, stats: '物理攻击 +820；力量 +48' },
  { id: 'i2', name: '旅者胸甲', type: '防具', rarity: '稀有', level: 55, description: '适合长途远征的轻型胸甲。', tradeable: true, stats: '物理防御 +386；体力 +22' },
  { id: 'i3', name: '月港护符', type: '首饰', rarity: '传说', level: 55, description: '来自月港收藏家的古老护符。', tradeable: true, stats: '暴击率 +4%；力量 +31' },
  { id: 'i4', name: '精炼铁矿', type: '材料', rarity: '普通', level: 1, description: '常见的装备锻造材料。', tradeable: true, stats: '锻造材料' },
]

export const equipment: Equipment[] = [
  { slot: '武器', item: inventory[0] }, { slot: '头部', item: null }, { slot: '上衣', item: inventory[1] },
  { slot: '下装', item: null }, { slot: '戒指', item: inventory[2] }, { slot: '项链', item: null },
]

export const listings: Listing[] = [
  { id: 'l1', item: { ...inventory[1], id: 'm1', name: '旅者胸甲 +3', rarity: '史诗' }, seller: '南风过境', quantity: 1, price: 128000, remaining: '3小时后' },
  { id: 'l2', item: { ...inventory[2], id: 'm2', name: '月港护符', rarity: '传说' }, seller: '夜班摸鱼人', quantity: 1, price: 560000, remaining: '7小时后' },
  { id: 'l3', item: inventory[3], seller: '铁匠学徒', quantity: 99, price: 320, remaining: '1天后' },
]

export const messages: ChatMessage[] = [
  { id: 'm1', channel: '世界', sender: '风语者', level: 60, content: '今天的港口委托组队还差一人。', time: '10:31' },
  { id: 'm2', channel: '交易', sender: '铁匠学徒', level: 41, content: '收 55 级稀有防具材料，可走交易行。', time: '10:36' },
  { id: 'm3', channel: '世界', sender: '午睡冠军', level: 55, content: '档案馆的新手指引写得很清楚，建议先看装备篇。', time: '10:40' },
]

export const archiveEntries: ArchiveEntry[] = [
  { id: 'a1', category: '职业', title: '近战职业', summary: '承担前排压力的稳定输出定位。', content: '近战职业以力量和物理攻击为主要成长方向。装备选择优先关注武器攻击与防御属性。' },
  { id: 'a2', category: '装备', title: '装备槽位说明', summary: '角色可装备武器、防具与首饰。', content: '装备会提供基础属性与附加效果。当前前端仅展示穿戴比较，实际改装由后端接口处理。' },
  { id: 'a3', category: '品质', title: '装备品质', summary: '普通、稀有、史诗、传说代表不同的装备价值。', content: '品质颜色仅用于信息识别，不代表当前页面可以生成或强化装备。' },
  { id: 'a4', category: '指南', title: '交易行使用指南', summary: '浏览、筛选和确认买卖物品。', content: '交易行中的价格、库存与成交状态必须以服务端结果为准；当前版本仅展示交互流程。' },
]

export const worldService = {
  listCharacters: async () => characters,
  getCharacter: async (id: string) => characters.find((character) => character.id === id) ?? characters[0],
  getInventory: async () => inventory,
  getEquipment: async () => equipment,
  searchListings: async () => listings,
  listMessages: async () => messages,
  listArchive: async () => archiveEntries,
}
