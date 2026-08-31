export type Profession = '近战' | '远程' | '辅助' | '法术'
export type Rarity = '普通' | '稀有' | '史诗' | '传说'
export type ItemType = '武器' | '防具' | '首饰' | '材料' | '消耗品'

export interface Account { id: string; username: string; displayName: string }
export interface Character { id: string; name: string; profession: Profession; level: number; power: number; gold: number; lastPlayed: string; avatar: string }
export interface Attribute { name: string; base: number; bonus: number; total: number }
export interface Item { id: string; name: string; type: ItemType; rarity: Rarity; level: number; description: string; tradeable: boolean; stats: string }
export interface Equipment { slot: string; item: Item | null }
export interface Listing { id: string; item: Item; seller: string; quantity: number; price: number; remaining: string }
export interface ChatMessage { id: string; channel: '世界' | '交易'; sender: string; level: number; content: string; time: string }
export interface ArchiveEntry { id: string; category: '职业' | '装备' | '品质' | '指南'; title: string; summary: string; content: string }
