window.onerror = function(msg, url, line, col, err) {	document.body.innerHTML = '<div style="color:red;background:black;padding:20px;font-size:18px;">' +
		'<b>出错了：</b><br>' + msg +
		'<br><br>行号：' + line + ':' + col +
		'<br><br>文件：' + (url || '') +
		'</div>'
	return false
}
// ===== Decimal 兼容补丁（break_infinity.js 没有 isNaN / isFinite） =====
if (typeof Decimal !== 'undefined') {
    if (!Decimal.prototype.isNaN) {
        Decimal.prototype.isNaN = function() {
            try { return this.toString() === "NaN"; } catch (e) { return true; }
        };
    }
    if (!Decimal.prototype.isFinite) {
        Decimal.prototype.isFinite = function() {
            try {
                let s = this.toString();
                return s !== "NaN" && s !== "Infinity" && s !== "-Infinity";
            } catch (e) { return false; }
        };
    }
}
let modInfo = {
	name: "乘数增量页",
	nameI18N: "TFITa",
	id: "Silite308_01",
	author: "Silite308",
	pointsName: "点数",
	modFiles: ["layers.js", "minigame.js", "tree.js"],

	internationalizationMod: false,
	changedDefaultLanguage: true,

	initialStartPoints: new Decimal (0),
	offlineLimit: 0,
}
// 动态计算离线时间上限（单位：小时）
Object.defineProperty(modInfo, 'offlineLimit', {
    get: function() {
        if (typeof hasAchievement === 'function') {
            if (hasAchievement('ach', 106)) return 3; // 3小时（成就69）
            if (hasAchievement('ach', 85)) return 2; // 2小时
            if (hasAchievement('ach', 47)) return 1; // 1小时
        }
        return 0;
    }
});
// ===== 分数硬上限 =====
var MAX_POINTS = new Decimal("1.8e308");

var colors = {
	button: { width: '250px', height: '40px', font: '25px', border: '3px' },
	default: {
		1: "#ffffff", 2: "#bfbfbf", 3: "#7f7f7f",
		color: "#dfdfdf", points: "#ffffff", locked: "#bf8f8f",
		background: "#0f0f0f", background_tooltip: "rgba(0, 0, 0, 0.75)",
	},
}

function hiddenLeftTable(){ return false }

let VERSION = { num: "1.006", name: "26-Chri" }

function changelog(){
	return i18n(`
		<br><br><br><h1>更新日志:</h1><br>(存在<span style='color: red'>剧透警告</span>)<br><br>
		<span style="font-size: 22px;">
		<h2>交流群：317351448<br>欢迎进群讨论</h2><br>
				<h3>v1.006 26-Chri
		26/12/25</h3> <br>
		- 祝大家圣诞节快乐！当前版本额外福利：IP获取*2<br>
		- 增加新层级：永恒！<br>
		- 永恒层进度：里程碑、升级（一行）、挑战（一个）<br>
		- 更改了版本号记录方式<br>
		- 添加许多文本与数值显示<br><br>
				<h3>v1.005 递进直至永恒
		26/12/19</h3><br>
		- 游戏内大多数值文本改用html样式显示<br>
		- 新增一行无限升级（绝对的最后一行）<br>
		- 稍加完善小游戏1<br>
		- 添加新层级：递进器（本质复制器2.0）<br>
		- 残局：69成就（1.8e308IP）<br><br>
		<h3>v1.004 小游戏更新
		26/12/12</h3><br>
		- 开发了小游戏1的界面（部分）<br>
		- 重做了一些无限升级<br>
		- 制作16个小游戏层级成就和一些新的主线成就<br>
		- 残局：63成就<br><br>
		<h3>v1.003.2 直到永恒之前-patch2
		26/12/08</h3><br>
		- 修复了2个bug（关于Ach55和IC5）<br>
		- 该项目已于12/05投到github上 欢迎来我的交流群讨论!<br>
		- 新增小游戏层级（e60ip解锁）<br>
		- 更新无限升级（全部？）<br>
		- 更新星星<br>
		- 新增一个加速里程碑<br>
		- 残局：60成就（达到永恒）<br><br>
			<h3>v1.002 无限升级 26/11/05</h3><br>
			- 更新了无限升级<br>
			- 更新无限挑战、生成器<br>
			- 更新自动化层级<br>
			- 层级层新增加速里程碑，你可以加快游戏进程<br>
			- 新增打破无限<br>
			- 优化了界面显示和部分文本<br>
			- 中途修复了无数bug<br>
			- 残局：46成就<br><br>
			<h3>v1.001.1 无限 26/10/31</h3><br>
			- 更新至无限前<br>
			- 残局：28成就（达到无限）<br>
			- 修复了一个小bug（patch 1）<br><br>
			<h3>v1.000 基础更新 26/10/18</h3><br>
				- 开发了本游戏<br>
				- 本游戏大部分内容<s>照抄</s>基于旋转放置玩法开发<br>
				- 残局：10成就
			<br><br>
		`, false)
} 

function winText(){
	return i18n(`你暂时完成了游戏!`, `Congratulations! You have reached the end and beaten this game, but for now...`, false)
}

var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints(){ return new Decimal(modInfo.initialStartPoints) }
function canGenPoints(){ return true }

// ===== 通用数值安全函数（全局自愈） =====
function sanitizeDec(d, fallback) {
    if (!(d instanceof Decimal)) return new Decimal(fallback);
    if (d.isNaN() || !d.isFinite()) return new Decimal(fallback);
    return d;
}

function getChallengesCompleted() {
    let count = 0;
    if (player.inf && player.inf.challenges) {
        for (let cid in player.inf.challenges) {
            if (player.inf.challenges[cid]) count++;
        }
    }
    return count;
}

// 获取已完成成就数量（动态统计，用于成就 #51）
function getAchievementsCompleted() {
    if (typeof layers === 'undefined' || !layers.ach || !layers.ach.achievements) return 0;
    let achIds = Object.keys(layers.ach.achievements).filter(k => !isNaN(k));
    return achIds.filter(id => hasAchievement('ach', parseInt(id))).length;
}

// ===== 星星系统 =====

function getStardustBuyableLvl(id) {
    if (!player.inf || !player.inf.buyables) return new Decimal(0);
    return sanitizeDec(player.inf.buyables[id], 0);
}

function getStarBase() {
    let v = new Decimal(2.75).add(new Decimal(0.275).mul(getStardustBuyableLvl(32)));
    return sanitizeDec(v, 2.75);
}

function getStarExponent() {
    let v = new Decimal(0.4).add(new Decimal(0.05).mul(getStardustBuyableLvl(33)));
    return sanitizeDec(v, 0.4);
}

function getStardustGain() {
    if (!player.inf) return new Decimal(0);
    let stars = sanitizeDec(player.inf.stars, 0);
    if (stars.lte(0)) return new Decimal(0);
    let base = getStarBase();
    let gain = new Decimal(0.25).mul(base.pow(stars));
    // 成就55（id 86）：无限次数加成星尘，公式 lg(inf + 1)
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 86)) {
        let inf = sanitizeDec(player.inf.infinity, 0);
        gain = gain.mul(inf.add(1).log10());
    }
    // 成就58（id 92）：星尘获取自增，公式 ln(lg(星尘+10) + 2)
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 92)) {
        let sd = sanitizeDec(player.inf.stardust, 0);
        let inner = sd.add(10).log10().add(2);
        let innerNum = inner.toNumber();
        if (isFinite(innerNum) && innerNum > 0) {
            let mult = new Decimal(Math.log(innerNum));
            if (mult.gt(0) && !mult.isNaN() && mult.isFinite()) {
                gain = gain.mul(mult);
            }
        }
    }
    // u93：无限次数加成星尘获取，公式 lg(inf + 10)
    if (player.inf.upgrades && player.inf.upgrades.includes(93)) {
        let inf = sanitizeDec(player.inf.infinity, 0);
        let mult = inf.add(10).log10();
        if (mult.gt(0) && !mult.isNaN() && mult.isFinite()) {
            gain = gain.mul(mult);
        }
    }
    // u95：星尘获取 ×100
    if (player.inf.upgrades && player.inf.upgrades.includes(95)) {
        gain = gain.mul(100);
    }
    // 小游戏成就31：星尘获取 ×5
    if (typeof hasAchievement === 'function' && hasAchievement('minigame1', 31)) {
        gain = gain.mul(5);
    }
    // u101：IP 加成星尘获取 (1 + lg(ip + 1))
    if (player.inf.upgrades && player.inf.upgrades.includes(101)) {
        let ip = sanitizeDec(player.inf.points, 0);
        let mult = ip.add(1).log10().add(1);
        if (mult.gt(0) && !mult.isNaN() && mult.isFinite()) {
            gain = gain.mul(mult);
        }
    }
    // 成就64（id 101）：无限次数加成星尘获取，公式 1 + lg(inf + 1)
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 101)) {
        let inf = sanitizeDec(player.inf.infinity, 0);
        let mult = new Decimal(1).add(inf.add(1).log10());
        if (mult.gt(0) && !mult.isNaN() && mult.isFinite()) {
            gain = gain.mul(mult);
        }
    }
    // 永恒加成：星尘获取
    if (typeof getEternityStardustBonus === 'function') {
        gain = gain.mul(getEternityStardustBonus(getCurrentEtr()));
    }
    return sanitizeDec(gain, 0);
}

function getStardustEffect() {
    if (!player.inf) return new Decimal(1);
    let sd = sanitizeDec(player.inf.stardust, 0);
    if (sd.lte(0)) return new Decimal(1);
    let exp = getStarExponent();
    let eff = sd.pow(exp);
    if (eff.lt(1)) eff = new Decimal(1);
    return sanitizeDec(eff, 1);
}

// n 为已拥有的星星数，返回购买下一颗的价格
function getStarPrice(n) {
    let nDec = new Decimal(n);
    if (nDec.isNaN() || !nDec.isFinite() || nDec.lt(0)) nDec = new Decimal(0);
    let starIndex = nDec.add(1);
    if (starIndex.lte(19)) {
        return new Decimal(10).pow(new Decimal(33).add(new Decimal(3).mul(starIndex.sub(1))));
    } else if (starIndex.lte(32)) {
        return new Decimal(10).pow(new Decimal(87).add(new Decimal(7).mul(starIndex.sub(19))));
    } else if (starIndex.eq(33)) {
        return new Decimal("1e200");
    } else {
        return new Decimal("1e200").mul(new Decimal(10).pow(new Decimal(15).mul(starIndex.sub(33))));
    }
}
// ===== 递进器系统 =====
function ensureProgData() {
    if (!player.prog) player.prog = {};
    player.prog.points = sanitizeDec(player.prog.points, 1);
    if (player.prog.points.lt(1)) player.prog.points = new Decimal(1);
    if (player.prog.points.gt("1.8e308")) player.prog.points = new Decimal("1.8e308");
    player.prog.cores = sanitizeDec(player.prog.cores, 0);
    if (!player.prog.buyables) player.prog.buyables = {};
    for (let id of [11, 12, 13]) {
        player.prog.buyables[id] = sanitizeDec(player.prog.buyables[id], 0);
    }
}

function getProgEnergy() {
    if (!player.prog || player.prog.points === undefined) return new Decimal(1);
    let e = sanitizeDec(player.prog.points, 1);
    if (e.lt(1)) e = new Decimal(1);
    if (e.gt("1.8e308")) e = new Decimal("1.8e308");
    return e;
}

function getProgCores() {
    if (!player.prog || player.prog.cores === undefined) return new Decimal(0);
    return sanitizeDec(player.prog.cores, 0);
}

function getProgCoreExpBonus() {
    // 每个核心使递进能量效果指数 +0.05
    return getProgCores().mul(0.05);
}

function getProgCoreGEBonus() {
    // 生成器指数 +0.02，软上限 +1（50核心）后每核心 +0.0075
    let c = getProgCores();
    if (c.lte(0)) return new Decimal(0);
    let first = c.min(50).mul(0.02);
    let after = c.sub(50).max(0).mul(0.0075);
    return first.add(after);
}

function getProgEffect() {
    let energy = getProgEnergy();
    let exp = new Decimal(3).add(getProgCoreExpBonus());
    let inner = energy.add(10).log10();
    if (inner.lt(0)) inner = new Decimal(0);
    let eff = inner.pow(exp);
    if (eff.lt(1)) eff = new Decimal(1);
    return sanitizeDec(eff, 1);
}
// ===== 递进器时间预估 =====
function getProgPerSecond() {
    ensureProgData();
    let lvl11 = sanitizeDec(player.prog.buyables[11], 0);
    let lvl12 = sanitizeDec(player.prog.buyables[12], 0);
    let multPerStep = new Decimal(1).add(lvl11.div(100));
    let rate = new Decimal(10).div(9).pow(lvl12);
    let devSpeed = (player.devSpeed && player.devSpeed > 0) ? new Decimal(player.devSpeed) : new Decimal(1);
    return multPerStep.pow(rate.mul(devSpeed));
}

function getProgTimeToNextCore() {
    let energy = getProgEnergy();
    let perSecond = getProgPerSecond();
    if (perSecond.lte(1) || perSecond.isNaN() || !perSecond.isFinite()) {
        return new Decimal("1e1000");
    }
    let need = new Decimal(308.25).sub(energy.log10());
    if (need.lte(0)) return new Decimal(0);
    let denom = perSecond.log10();
    if (denom.lte(0)) return new Decimal("1e1000");
    return need.div(denom);
}

function getProgTimeToMaxCores() {
    ensureProgData();
    let cores = getProgCores();
    let limit = sanitizeDec(player.prog.buyables[13], 0);
    if (cores.gte(limit)) return new Decimal(0);
    let timeNext = getProgTimeToNextCore();
    let perSecond = getProgPerSecond();
    if (perSecond.lte(1) || perSecond.isNaN() || !perSecond.isFinite()) {
        return new Decimal("1e1000");
    }
    let denom = perSecond.log10();
    if (denom.lte(0)) return new Decimal("1e1000");
    let timeFull = new Decimal(308.25).div(denom);
    let remaining = limit.sub(cores).sub(1);
    if (remaining.lt(0)) remaining = new Decimal(0);
    return timeNext.add(timeFull.mul(remaining));
}

function formatProgTime(sec) {
    if (!(sec instanceof Decimal) || sec.isNaN() || !sec.isFinite()) return "∞";
    if (sec.gt("1e100")) return "∞";
    if (sec.lt(1)) {
        return sec.mul(1000).toNumber().toFixed(2) + " ms";
    }
    return sec.toNumber().toFixed(2) + " s";
}
//永恒系统
function ensureEternityData() {
    if (!player.et) player.et = {};
    player.et.points = sanitizeDec(player.et.points, 0);
    player.et.etr = sanitizeDec(player.et.etr, 0);
    player.et.ap = sanitizeDec(player.et.ap, 0);
if (!player.et.challengeCounts || typeof player.et.challengeCounts !== 'object') player.et.challengeCounts = {};
    if (!player.et.lab) player.et.lab = {};
    player.et.lab.lp = sanitizeDec(player.et.lab.lp, 0);
    player.et.lab.rp = sanitizeDec(player.et.lab.rp, 0);
    player.et.lab.add = sanitizeDec(player.et.lab.add, 0);
    player.et.lab.factor = sanitizeDec(player.et.lab.factor, 1);
    if (player.et.lab.factor.lt(1)) player.et.lab.factor = new Decimal(1);
    player.et.lab.exponent = sanitizeDec(player.et.lab.exponent, 1);
    if (player.et.lab.exponent.lt(1)) player.et.lab.exponent = new Decimal(1);
    player.et.sn = sanitizeDec(player.et.sn, 0);
    if (!player.et.buyables) player.et.buyables = {};
    for (let id of [11, 12, 13]) {
        player.et.buyables[id] = sanitizeDec(player.et.buyables[id], 0);
    }
    if (!Array.isArray(player.et.upgrades)) player.et.upgrades = [];
}
function canEternity() {
    ensureInfinityData();
    return player.inf && player.inf.points && player.inf.points.gte("1.8e308");
}

function getEternityGain() {
    ensureInfinityData();
    if (!player.inf.points || player.inf.points.lt("1.8e308")) return new Decimal(0);
    let ip = player.inf.points;
    let lgs = ip.add(1).log10();
    let exp = lgs.div(308.25).sub(1);
    let ep = new Decimal(10).pow(exp);
    return sanitizeDec(ep, 0);
}
// ===== 永恒加成（按永恒次数 etr 计算） =====
function getEternityMultBonus(etr) {
    let e = sanitizeDec(etr, 0);
    if (e.lt(20)) return e.add(1);
    return new Decimal(21).mul(e.add(1).div(21).pow(0.1));
}

function getEternityInfBonus(etr) {
    let e = sanitizeDec(etr, 0);
    if (e.lt(20)) return e.pow(1.2).add(1);
    let base = new Decimal(21).pow(1.5);
    return base.mul(e.pow(1.2).add(1).div(base).pow(0.1));
}

function getEternityGPBonus(etr) {
    let e = sanitizeDec(etr, 0);
    if (e.lt(20)) return e.add(1).pow(1.1);
    let base = new Decimal(21).pow(1.3);
    return base.mul(e.pow(1.1).add(1).div(base).pow(0.1));
}

function getEternityStardustBonus(etr) {
    let e = sanitizeDec(etr, 0);
    if (e.lt(10)) return new Decimal(10).pow(e);
    return e.pow(10);
}

function getCurrentEtr() {
    return (player.et && player.et.etr) ? sanitizeDec(player.et.etr, 0) : new Decimal(0);
}

function doEternityReset(force) {
    ensureEternityData();
    if (!force && !canEternity()) return;
    
    // 只有正常永恒重置才给予奖励；force（重置升级按钮触发）不给 ep/etr
    if (!force) {
        let gain = getEternityGain();
        player.et.points = player.et.points.add(gain);
        player.et.etr = player.et.etr.add(1);
    }
    
    // 保留无限升级 11/21/31（自动化相关）
    if (player.inf && Array.isArray(player.inf.upgrades)) {
        player.inf.upgrades = player.inf.upgrades.filter(id => id === 11 || id === 21 || id === 31);
    }
    
    // 重置无限点数、无限次数
    player.inf.points = new Decimal(0);
    player.inf.infinity = new Decimal(0);
    player.inf.lastIPGain = new Decimal(0);
    player.inf.activeChallenge = null;
    player.inf.lastActiveChallenge = null;
    
    // 重置已购买的各种生成器
    for (let i = 0; i < 10; i++) {
        let id = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25][i];
        player.inf.generators[id] = new Decimal(0);
        player.inf.gens[id] = new Decimal(0);
    }
    
    // 重置 gp、ge
    player.inf.gp = new Decimal(0);
    player.inf.ge = new Decimal(0.666);
    
    // 重置无限挑战完成状态
    player.inf.challenges = {};
    player.inf.challenge_broken = false;
    
    // 重置星星和所有星星购买项
    player.inf.stars = new Decimal(0);
    player.inf.stardust = new Decimal(0);
    for (let id of [31, 32, 33, 41, 42, 51, 52]) {
        player.inf.buyables[id] = new Decimal(0);
    }
    
    // 重置递进器
    if (player.prog) {
        player.prog.points = new Decimal(1);
        player.prog.cores = new Decimal(0);
        player.prog.buyables = { 11: new Decimal(0), 12: new Decimal(0), 13: new Decimal(0) };
    }
    
    // 重置 Infinity 所重置的内容
    hardResetAll();
}
// ===== 永恒挑战（使用 TMT 原生挑战系统） =====
var ETERNITY_CHALLENGE_REWARD_MAP = {
    11: [3, 5, 10, 20, 40]
};
var ETERNITY_CHALLENGE_PENALTY_MAP = {
    11: [20, 128, 512, 2000, 7500]
};

function getEternityChallengeCount(id) {
    if (!player.et || !player.et.challengeCounts) return 0;
    return Number(player.et.challengeCounts[id] || 0);
}

function getEternityChallengesCompletedCount() {
    let count = 0;
    for (let id in ETERNITY_CHALLENGE_REWARD_MAP) {
        count += getEternityChallengeCount(parseInt(id));
    }
    return count;
}

function getEternityChallengeRewardMult() {
    let mult = new Decimal(1);
    for (let id in ETERNITY_CHALLENGE_REWARD_MAP) {
        let count = getEternityChallengeCount(parseInt(id));
        let rewards = ETERNITY_CHALLENGE_REWARD_MAP[id];
        if (count > 0 && count <= rewards.length) {
            mult = mult.mul(rewards[count - 1]);
        }
    }
    return sanitizeDec(mult, 1);
}

function getEternityChallengePenalty() {
    if (typeof inChallenge !== 'function') return new Decimal(1);
    for (let id in ETERNITY_CHALLENGE_PENALTY_MAP) {
        if (inChallenge('et', parseInt(id))) {
            let count = getEternityChallengeCount(parseInt(id));
            let penalties = ETERNITY_CHALLENGE_PENALTY_MAP[id];
            let level = Math.min(count, penalties.length - 1);
            return new Decimal(penalties[level] || 1);
        }
    }
    return new Decimal(1);
}

function getEternityChallengeProductionMult() {
    let reward = getEternityChallengeRewardMult();
    let penalty = getEternityChallengePenalty();
    let res = reward.div(penalty);
    if (res.isNaN() || !res.isFinite() || res.lte(0)) return new Decimal(1);
    return res;
}

function resetForEternityChallenge() {
    ensureEternityData();
    ensureInfinityData();
    
    // 保留无限升级 11/21/31
    if (player.inf && Array.isArray(player.inf.upgrades)) {
        player.inf.upgrades = player.inf.upgrades.filter(id => id === 11 || id === 21 || id === 31);
    }
    
    player.inf.points = new Decimal(0);
    player.inf.infinity = new Decimal(0);
    player.inf.lastIPGain = new Decimal(0);
    player.inf.activeChallenge = null;
    player.inf.lastActiveChallenge = null;
    
    for (let i = 0; i < 10; i++) {
        let id = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25][i];
        player.inf.generators[id] = new Decimal(0);
        player.inf.gens[id] = new Decimal(0);
    }
    
    player.inf.gp = new Decimal(0);
    player.inf.ge = new Decimal(0.666);
    player.inf.challenges = {};
    player.inf.challenge_broken = false;
    
    player.inf.stars = new Decimal(0);
    player.inf.stardust = new Decimal(0);
    for (let id of [31, 32, 33, 41, 42, 51, 52]) {
        player.inf.buyables[id] = new Decimal(0);
    }
    
    hardResetAll();
    // 注意：这里不重置 player.prog（递进器）和 player.et（永恒数据）
}

// ===== 乘数系统 =====

var multiplierOrder = ["red", "orange", "yellow", "green", "teal", "cyan", "blue", "purple", "pink", "white"]

var multiplierNames = {
    red: "红色乘数", orange: "橙色乘数", yellow: "黄色乘数", green: "绿色乘数", teal: "蓝绿色乘数",
    cyan: "青色乘数", blue: "蓝色乘数", purple: "紫色乘数", pink: "粉色乘数", white: "白色乘数",
}

var multiplierColors = {
    red:    "#ff5555", orange: "#ff9900", yellow: "#ffff00", green:  "#00ff00", teal:   "#00c896",
    cyan:   "#00ffff", blue:   "#6a6aff", purple: "#b45cff", pink:   "#ff69b4", white:  "#ffffff",
}

var prestigeMultColor = "#ffd700";
var generalExponentColor = "#00bfff";
var MULT_GROWTH_PER_LEVEL = new Decimal(0.001);

var buyableConfig = {
    red:    { id: 11, base: new Decimal(4),    mult: new Decimal(1.2),  eff: new Decimal(0.02)   },
    orange: { id: 12, base: new Decimal(100),  mult: new Decimal(1.24), eff: new Decimal(0.01)   },
    yellow: { id: 13, base: new Decimal(1000), mult: new Decimal(1.28), eff: new Decimal(0.0067) },
    green:  { id: 14, base: new Decimal(1e4),  mult: new Decimal(1.32), eff: new Decimal(0.005)  },
    teal:   { id: 15, base: new Decimal(1e6),  mult: new Decimal(1.36), eff: new Decimal(0.004)  },
    cyan:   { id: 21, base: new Decimal(1e9),  mult: new Decimal(1.4),  eff: new Decimal(0.0033) },
    blue:   { id: 22, base: new Decimal(1e12), mult: new Decimal(1.44), eff: new Decimal(0.0029) },
    purple: { id: 23, base: new Decimal(1e15), mult: new Decimal(1.48), eff: new Decimal(0.0025) },
    pink:   { id: 24, base: new Decimal(1e18), mult: new Decimal(1.52), eff: new Decimal(0.0022) },
    white:  { id: 25, base: new Decimal(1e27), mult: new Decimal(1.56), eff: new Decimal(0.002)  },
};

// 统一计算当前等级下的实际倍率（含等级成长，以及所有成/挑战/升级对倍率的修正）
function calcBuyableMult(key, lvl) {
    let cfg = buyableConfig[key];
    let x = new Decimal(lvl || 0);
    if (x.isNaN() || !x.isFinite() || x.lt(0)) x = new Decimal(0);

    // 1. 基础倍率 + 等级成长
    let m = cfg.mult.add(MULT_GROWTH_PER_LEVEL.mul(x));

    // 2. 成就37：红色乘数工厂价格倍率基础 -0.03
    if (key === "red" && typeof hasAchievement === 'function' && hasAchievement('ach', 37)) {
        m = m.sub(0.03);
    }

    // 3. 挑战33奖励：所有颜色价格倍率 ^0.9
    if (typeof hasChallenge === 'function' && hasChallenge('inf', 33)) {
        m = m.pow(0.9);
    }

    // 4. u102：所有工厂价格倍率 -1
    if (player.inf && player.inf.upgrades && player.inf.upgrades.includes(102)) {
        m = m.sub(1);
    }

    // 保护机制1：最低 1.00001
    if (m.lt(1.00001)) {
        m = new Decimal(1.00001);
    }

    // 5. u103：所有工厂价格倍率 ^0.8
    if (player.inf && player.inf.upgrades && player.inf.upgrades.includes(103)) {
        m = m.pow(0.8);
    }

    // 保护机制2：最低 1.00001
    if (m.lt(1.00001)) {
        m = new Decimal(1.00001);
    }

    return sanitizeDec(m, 1.00001);
}

function getBuyablePrice(key, lvl){
    let cfg = buyableConfig[key];
    let x = new Decimal(lvl || 0);
    if (x.isNaN() || !x.isFinite() || x.lt(0)) x = new Decimal(0);
    let m = calcBuyableMult(key, x);
    return cfg.base.mul(m.pow(x));
}

// 供 UI 显示使用：返回该等级下的实际倍率
function getActualBaseMult(key, lvl){
    if (lvl === undefined) lvl = _getBuyLvl(buyableConfig[key].id);
    return calcBuyableMult(key, lvl);
}
function getBuyableTotalMult(key, lvl) {
    if (lvl === undefined) lvl = _getBuyLvl(buyableConfig[key].id);
    let x = new Decimal(lvl || 0);
    if (x.isNaN() || !x.isFinite() || x.lt(0)) x = new Decimal(0);
    if (x.lte(0)) return new Decimal(1);
    let m = calcBuyableMult(key, x);
    return sanitizeDec(m.pow(x), 1);
}

// 兼容旧调用名称
function getBuyableBaseMult(key){
    return getActualBaseMult(key, _getBuyLvl(buyableConfig[key].id));
}

function _getBuyLvl(id){
    if (!player.p) return new Decimal(0);
    if (!player.p.buyables) player.p.buyables = {};
    return sanitizeDec(player.p.buyables[id], 0);
}
function _setBuyLvl(id, v){
    if (!player.p) return;
    if (!player.p.buyables) player.p.buyables = {};
    player.p.buyables[id] = new Decimal(v);
}
function getEffectiveGP() {
    return softCapGP(sanitizeDec(player.inf && player.inf.gp, 0));
}
// ===== gp 软上限 =====
function softCapGP(gp) {
    if (!(gp instanceof Decimal) || gp.isNaN() || !gp.isFinite()) return new Decimal(0);
    if (gp.lt(1)) return gp.max(0);
    return gp;
}

function getGPMult(gp, ge) {
    gp = sanitizeDec(gp, 0);
    if (gp.lt(1)) gp = new Decimal(1);
    let val = gp.pow(ge);
    if (!(val instanceof Decimal) || val.isNaN() || !val.isFinite()) {
        // 防爆：极端溢出的兜底（不构成软上限，正常游戏不会碰到）
        return new Decimal(10).pow(new Decimal("1e308"));
    }
    if (val.lt(1)) return new Decimal(1);
    return val;
}

// 计算有效生成器指数（含 u35、u82、u85）
function getEffectiveGE() {
    ensureInfinityData();
    let gp = softCapGP(sanitizeDec(player.inf.gp, 0));
    let ge = sanitizeDec(player.inf.ge, 0.666);
    let upgs = player.inf.upgrades || [];
    if (upgs.includes(35)) ge = ge.add(0.08);
    if (upgs.includes(82)) ge = ge.add(0.15);
    if (upgs.includes(85)) {
        let gpSafe = gp.max(1);
        let bonus = gpSafe.log10().add(1).log10().add(1).div(50).mul(1.8);
        if (bonus.gt(16.38)) bonus = new Decimal(16.38);
        ge = ge.add(bonus);
    }
    // 递进核心：生成器指数加成
    ge = ge.add(getProgCoreGEBonus());
    return sanitizeDec(ge, 0.666);
}

function getMultiplierGain(key){
    let cfg = buyableConfig[key];
    let lvl = _getBuyLvl(cfg.id);
    let effectiveLvl = lvl;
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 71)) {
        effectiveLvl = effectiveLvl.add(12);
    }
    if (effectiveLvl.lte(0)) return new Decimal(0);
    
    ensureAscensionData();
    let prm1 = getPrm1Effect();
    let prm2 = getPrm2Effect();
    
    let ach10Mult = (typeof hasAchievement === 'function' && hasAchievement('ach', 23)) ? new Decimal(1.05) : new Decimal(1);
    let ach13Mult = (typeof hasAchievement === 'function' && hasAchievement('ach', 26)) ? new Decimal(1.05) : new Decimal(1);
    let ach15Mult = (typeof hasAchievement === 'function' && hasAchievement('ach', 31)) ? new Decimal(1.1) : new Decimal(1);

    let eff = cfg.eff;
    if (inChallenge('inf', 31)) eff = eff.div(2);
    if (hasChallenge('inf', 31)) eff = eff.mul(1.2);

    let gain = eff.mul(prm1).mul(effectiveLvl).mul(prm2).mul(ach10Mult).mul(ach13Mult).mul(ach15Mult);
    
    if ((key === "red" || key === "orange" || key === "yellow") && 
        typeof hasAchievement === 'function' && hasAchievement('ach', 44)) {
        if (gain.gt(0)) gain = gain.pow(1.03);
    }
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 45)) {
        if (gain.gt(0)) gain = gain.pow(1.01);
    }

    if (key === "red" && typeof hasAchievement === 'function' && hasAchievement('ach', 51)) {
        gain = gain.mul(1.2);
    }
    // 成就56（id 87）：红色乘数工厂效率^1.02
    if (key === "red" && typeof hasAchievement === 'function' && hasAchievement('ach', 87)) {
        if (gain.gt(0)) gain = gain.pow(1.02);
    }
    ensureInfinityData();
    let upgs = player.inf.upgrades || [];
    if (upgs.includes(13)) gain = gain.mul(1.1);
    if (upgs.includes(14)) gain = gain.mul(1.2);
    // u83：所有颜色工厂效率 ×4
    if (upgs.includes(83)) gain = gain.mul(4);

    let gp = sanitizeDec(player.inf.gp, 0);
    let ge = getEffectiveGE();
    let gpMult = getGPMult(gp, ge);
    gain = gain.mul(gpMult);
    
    if (inChallenge('inf', 12)) gain = gain.pow(0.69);
    if (hasChallenge('inf', 12)) gain = gain.mul(2);

    // 成就 #48（id 76）：所有颜色乘数工厂 ×2
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 76)) {
        gain = gain.mul(2);
    }
    // 永恒加成：乘数获取 × 工厂效率（同一公式，两项都生效）
    if (typeof getEternityMultBonus === 'function') {
        let eb = getEternityMultBonus(getCurrentEtr());
        gain = gain.mul(eb).mul(eb);
    }
    // 永恒升级14/15：生产效率（生产速度）
    if (player.et && Array.isArray(player.et.upgrades)) {
        if (player.et.upgrades.includes(14)) gain = gain.mul(1.4);
        if (player.et.upgrades.includes(15)) gain = gain.mul(2.5);
    }
    // 永恒挑战：永久奖励 / 当前惩罚
    if (typeof getEternityChallengeProductionMult === 'function') {
        gain = gain.mul(getEternityChallengeProductionMult());
    }
    return sanitizeDec(gain, 0);
}

function multiplierProduction(diff){
    if (!player.p) return;
    for (let k of multiplierOrder) {
        let gain = getMultiplierGain(k);
        if (gain.lte(0)) continue;
        let eff = gain.mul(diff);
        let cur = new Decimal(player.p[k] === undefined ? 1 : player.p[k]);
        if (cur.lt(1) || cur.isNaN() || !cur.isFinite()) cur = new Decimal(1);
        player.p[k] = cur.add(eff);
    }
}

function ensureMultiplierData(){
    if(!player.p) player.p = {};
    for (let k of multiplierOrder){
        player.p[k] = sanitizeDec(player.p[k], 1);
        if (player.p[k].lt(1)) player.p[k] = new Decimal(1);
    }
    if (!player.p.buyables) player.p.buyables = {};
    for (let k of multiplierOrder){
        let id = buyableConfig[k].id;
        player.p.buyables[id] = sanitizeDec(player.p.buyables[id], 0);
    }
}

function getLayerMultiplier(key){
    if(!player.p || player.p[key] === undefined) return new Decimal(1)
    let v = new Decimal(player.p[key])
    if(v.lt(1) || v.isNaN() || !v.isFinite()) v = new Decimal(1)
    return v
}

// ===== 声望系统 =====

function ensurePrestigeData(){
    if(!player.pt) player.pt = {};
    if(player.pt.unlocked === undefined) player.pt.unlocked = true;
    player.pt.points = sanitizeDec(player.pt.points, 0);
    player.pt.pm = sanitizeDec(player.pt.pm, 1);
    if (player.pt.pm.lt(1)) player.pt.pm = new Decimal(1);
    player.pt.pe = sanitizeDec(player.pt.pe, 0);
    player.pt.lastScore = sanitizeDec(player.pt.lastScore, 0);
}

function getPrestigeMult(){
    if(!player.pt || player.pt.pm === undefined) return new Decimal(1);
    let v = sanitizeDec(player.pt.pm, 1);
    if(v.lt(1)) v = new Decimal(1);
    return v;
}

function getGeneralExponent() {
    if (!player.pt || player.pt.pe === undefined) return new Decimal(1);
    let peVal = sanitizeDec(player.pt.pe, 0);
    if (inChallenge('inf', 31)) peVal = peVal.div(2);
    let base = new Decimal(1).add(peVal);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 35)) base = base.add(0.01);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 42)) base = base.add(0.02);
    ensureInfinityData();
    if (player.inf.upgrades && player.inf.upgrades.includes(12)) {
        let lvl51 = getStardustBuyableLvl(51);
        base = base.add(0.01).add(new Decimal(0.01).mul(lvl51));
    }
    if (inChallenge('inf', 13)) base = base.sub(0.4);
    if (hasChallenge('inf', 13)) base = base.add(0.03);
    if (base.lt(0)) base = new Decimal(0);
    // u64：通用指数整体 ×1.1
    if (player.inf.upgrades && player.inf.upgrades.includes(64)) {
        base = base.mul(1.1);
    }
    // u73：通用指数整体再次 ×1.1
    if (player.inf.upgrades && player.inf.upgrades.includes(73)) {
        base = base.mul(1.1);
    }
    // u92：通用指数 ×1.05
    if (player.inf.upgrades && player.inf.upgrades.includes(92)) {
        base = base.mul(1.05);
    }
    // 成就53（id 84）：生成器指数加成通用指数
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 84)) {
        let ge = getEffectiveGE();
        if (ge.gt(1)) {
            let mult;
            if (ge.lte(2)) {
                mult = ge;
            } else {
                mult = ge.sub(1).log10().add(1).log10().add(2);
            }
            base = base.mul(mult);
        }
    }
    // 永恒升级12：通用指数 +0.02
    if (player.et && Array.isArray(player.et.upgrades) && player.et.upgrades.includes(12)) {
        base = base.add(0.02);
    }
    // 永恒升级13：通用指数 +0.03
    if (player.et && Array.isArray(player.et.upgrades) && player.et.upgrades.includes(13)) {
        base = base.add(0.03);
    }
    return sanitizeDec(base, 1);
}

var PRESTIGE_THRESHOLD = new Decimal(1e10);

function getPrestigeGain(){
    if(!player.points || player.points.lt(PRESTIGE_THRESHOLD)){
        return { pm: new Decimal(1), pe: new Decimal(0) };
    }
    let lgs = player.points.log10();
    
    // pe 软上限
    let peRaw = lgs.sub(5).div(225);
    let pe;
    if (peRaw.gte(2)) {
        let ptsPlus1 = player.points.add(1);
        let inner = ptsPlus1.log10();
        let mid = inner.add(1).log10();
        let outer = mid.log10();
        let offset = new Decimal("1e455").add(1).log10().add(1).log10().log10();
        pe = new Decimal(2).add(outer.sub(offset));
    } else {
        pe = peRaw;
    }
    if(pe.lt(0) || pe.isNaN() || !pe.isFinite()) pe = new Decimal(0);
    
    ensureInfinityData();
    let basePM = new Decimal(2.56);
    if (player.inf.upgrades && player.inf.upgrades.includes(15)) {
        basePM = new Decimal(2.70);
    }
    
    let ach34Factor = (typeof hasAchievement === 'function' && hasAchievement('ach', 34)) ? new Decimal(1.01) : new Decimal(1);
    let ach46Factor = new Decimal(1);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 46) && pe.gt(1)) {
        ach46Factor = pe;
    }
    
    let pm;
    if (player.points.gt("1.8e308")) {
        // pm 软上限：1e100 × basePM ^ (ach34Factor × ach46Factor × (lg(lg pts))^2)
        let newExp = ach34Factor.mul(ach46Factor).mul(lgs.log10().pow(2));
        // u71：无限加成 pm 软上限后的指数，公式 lg(无限 + 10)
        if (player.inf.upgrades && player.inf.upgrades.includes(71)) {
            let inf = sanitizeDec(player.inf.infinity, 0);
            newExp = newExp.mul(inf.add(10).log10());
        }
        pm = new Decimal("1e100").mul(basePM.pow(newExp));
    } else {
        let exp = lgs.sub(3).div(2.25).mul(ach34Factor).mul(ach46Factor);
        pm = basePM.pow(exp);
    }
    
    if(pm.lt(1) || pm.isNaN() || !pm.isFinite()) pm = new Decimal(1);

    // u72：pe 二次增益（pm 软上限之后生效，对 pm 再做指数提升）
    if (player.inf.upgrades && player.inf.upgrades.includes(72)) {
        if (pe.gte(1.5)) {
            let u72exp;
            if (pe.lt(3)) {
                u72exp = pe.div(1.5);
            } else {
                u72exp = new Decimal(2).mul(pe.sub(2).pow(0.3));
            }
            pm = pm.pow(u72exp);
        }
    }

    if (inChallenge('inf', 21)) pm = pm.pow(0.4);
    if (inChallenge('inf', 31)) pm = pm.div(2);
    if (hasChallenge('inf', 31)) pm = pm.mul(1.2);
    
    return { pm: sanitizeDec(pm, 1), pe: sanitizeDec(pe, 0) };
}

function canPrestige(){
    if(!player.points) return false;
    if(player.points.lt(PRESTIGE_THRESHOLD)) return false;
    let last = (player.pt && player.pt.lastScore) ? new Decimal(player.pt.lastScore) : new Decimal(0);
    return player.points.gt(last);
}

function doPrestigeReset(){
    if(!canPrestige()) return;
    ensureMultiplierData();
    ensurePrestigeData();

    let gain = getPrestigeGain();
    player.pt.lastScore = new Decimal(player.points);
    player.pt.pm = gain.pm;
    player.pt.pe = gain.pe;

    if (player.auto && player.auto[31]) {
        return;
    }

    player.points = new Decimal(0);
    for (let k of multiplierOrder) player.p[k] = new Decimal(1);
    for (let k of multiplierOrder) player.p.buyables[buyableConfig[k].id] = new Decimal(0);
}

// ===== 晋升系统 =====

function ensureAscensionData(){
    if(!player.prm) player.prm = {};
    player.prm.points = sanitizeDec(player.prm.points, 0);
    if(player.prm.ascended === undefined) player.prm.ascended = false;
    if(!player.prm.buyables) player.prm.buyables = {};
    for (let i = 1; i <= 4; i++){
        player.prm.buyables[i] = sanitizeDec(player.prm.buyables[i], 0);
    }
}

function getPrmLvl(id){
    ensureAscensionData();
    return sanitizeDec(player.prm.buyables[id], 0);
}

function getPrmEffectiveLvl(id){
    let lvl = getPrmLvl(id);
    if (hasChallenge('inf', 21)) lvl = lvl.add(3);
    return lvl;
}

function getPrm4Effect() {
    if (inChallenge('inf', 11)) return new Decimal(1);
    let lvl = getPrmEffectiveLvl(4);
    let exp = (typeof hasAchievement === 'function' && hasAchievement('ach', 33)) ? 0.52 : 0.48;
    if (hasChallenge('inf', 11)) exp += 0.075;
    let base = new Decimal(1).add(new Decimal(0.05).mul(lvl.pow(exp)));
    let ach16Mult = (typeof hasAchievement === 'function' && hasAchievement('ach', 32)) ? new Decimal(1.03) : new Decimal(1);
    let res = base.mul(ach16Mult);
    if (inChallenge('inf', 21)) res = res.pow(0.4);
    if (inChallenge('inf', 31)) res = res.div(2);
    if (hasChallenge('inf', 31)) res = res.mul(1.2);
    if (inChallenge('inf', 22)) {
        if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite() || res.lt(10)) res = new Decimal(10);
        if (res.gt("1e308")) res = new Decimal("1e308");
        let compressed = res.log10().log10().add(1);
        if (compressed.lt(0)) compressed = new Decimal(0);
        res = new Decimal(1).add(compressed.pow(0.2));
    }
    if (hasChallenge('inf', 22)) res = res.mul(1.1);
    if (player.inf.upgrades && player.inf.upgrades.includes(44)) {
        let challCount = getChallengesCompleted();
        res = res.mul(Decimal.pow(5, 0.1 + challCount / 10));
    }
    if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite()) res = new Decimal(1);
    return res;
}

function getPrm1Effect() {
    let lvl = getPrmEffectiveLvl(1);
    let res = lvl.pow(1.5).add(1).mul(getPrm4Effect());
    if (inChallenge('inf', 21)) res = res.pow(0.4);
    if (inChallenge('inf', 31)) res = res.div(2);
    if (hasChallenge('inf', 31)) res = res.mul(1.2);
    if (inChallenge('inf', 22)) {
        if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite() || res.lt(10)) res = new Decimal(10);
        if (res.gt("1e308")) res = new Decimal("1e308");
        let compressed = res.log10().log10().add(1);
        if (compressed.lt(0)) compressed = new Decimal(0);
        res = new Decimal(1).add(compressed.pow(0.2));
    }
    if (hasChallenge('inf', 22)) res = res.mul(1.1);
    if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite()) res = new Decimal(1);
    return res;
}

function getPrm2Effect() {
    if (inChallenge('inf', 11)) return new Decimal(1);
    let lvl = getPrmEffectiveLvl(2);
    let exp = 0.5;
    if (hasChallenge('inf', 11)) exp += 0.1;
    let res = new Decimal(1).add(lvl.pow(exp).div(2)).mul(getPrm4Effect());
    if (inChallenge('inf', 21)) res = res.pow(0.4);
    if (inChallenge('inf', 31)) res = res.div(2);
    if (hasChallenge('inf', 31)) res = res.mul(1.2);
    if (inChallenge('inf', 22)) {
        if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite() || res.lt(10)) res = new Decimal(10);
        if (res.gt("1e308")) res = new Decimal("1e308");
        let compressed = res.log10().log10().add(1);
        if (compressed.lt(0)) compressed = new Decimal(0);
        res = new Decimal(1).add(compressed.pow(0.2));
    }
    if (hasChallenge('inf', 22)) res = res.mul(1.1);
    if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite()) res = new Decimal(1);
    return res;
}

function getPrm3Effect() {
    let lvl = getPrmEffectiveLvl(3);
    let base = (typeof hasAchievement === 'function' && hasAchievement('ach', 34)) ? new Decimal(1.25) : new Decimal(1.2);
    if (player.inf && player.inf.upgrades && player.inf.upgrades.includes(61)) {
        base = base.add(0.2);
    }
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 36)) {
        let count = 0;
        if (typeof layers !== 'undefined' && layers.ach && layers.ach.achievements) {
            let achConfig = layers.ach.achievements;
            for (let id in achConfig) {
                if (!isNaN(id) && hasAchievement('ach', parseInt(id))) count++;
            }
        }
        base = base.add(new Decimal(count).mul(0.01));
    }
    if (player.inf && player.inf.upgrades && player.inf.upgrades.includes(84)) {
        let gp = sanitizeDec(player.inf.gp, 0);
        let ge = getEffectiveGE();
        let gpMult = getGPMult(gp, ge);
        let u84mult = new Decimal(1);
        if (gpMult.gt(0) && gpMult.isFinite()) {
            u84mult = gpMult.log10().add(1).log10().add(1).pow(1 / 3);
            if (u84mult.isNaN() || !u84mult.isFinite()) u84mult = new Decimal(1);
        }
        base = base.mul(u84mult.max(1));
    }
    let res = getPrm4Effect().mul(base.pow(lvl));
    if (inChallenge('inf', 21)) res = res.pow(0.4);
    if (inChallenge('inf', 31)) res = res.div(2);
    if (hasChallenge('inf', 31)) res = res.mul(1.2);
    if (inChallenge('inf', 22)) {
        if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite() || res.lt(10)) res = new Decimal(10);
        if (res.gt("1e308")) res = new Decimal("1e308");
        let compressed = res.log10().log10().add(1);
        if (compressed.lt(0)) compressed = new Decimal(0);
        res = new Decimal(1).add(compressed.pow(0.2));
    }
    if (hasChallenge('inf', 22)) res = res.mul(1.1);
    if (!(res instanceof Decimal) || res.isNaN() || !res.isFinite()) res = new Decimal(1);
    return res;
}

function getPrmPrice(lvl){
    let base = (typeof hasAchievement === 'function' && hasAchievement('ach', 41)) ? new Decimal(1.88) : new Decimal(2);
    if (hasChallenge('inf', 32)) base = base.sub(0.13);
    return base.pow(lvl);
}

function getAscensionExpGain(){
    if (inChallenge('inf', 32)) return new Decimal(0);
    let pm = getPrestigeMult();
    let nextPm = getPrestigeGain().pm;
    let m = Decimal.max(pm, nextPm);
    let res = m.div(1000).pow(0.75);
    if (inChallenge('inf', 31)) res = res.div(2);
    if (hasChallenge('inf', 31)) res = res.mul(1.2);
    if (player.inf.upgrades && player.inf.upgrades.includes(45)) {
        let challCount = getChallengesCompleted();
        let exp = Decimal.pow(1.5, 0.1 + challCount / 10);
        res = res.pow(exp);
    }
    // u55：晋升经验 ^1.2
    if (player.inf.upgrades && player.inf.upgrades.includes(55)) {
        res = res.pow(1.2);
    }
    // 成就 #47（id 75）：晋升经验获取 ^1.05
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 75)) {
        res = res.pow(1.05);
    }
    // u74：分数加成晋升经验（基于 lg(pts)）
    if (player.inf.upgrades && player.inf.upgrades.includes(74)) {
        if (player.points && player.points.gt("1e3080")) {
            let lgs = player.points.log10();
            let u74exp;
            if (lgs.lte(6160)) {
                u74exp = lgs.div(3080);
            } else {
                u74exp = new Decimal(2).add(lgs.div(6160).sub(1).pow(0.2221));
            }
            res = res.pow(u74exp);
        }
    }
    // 永恒加成：晋升经验
    if (typeof getEternityMultBonus === 'function') {
        res = res.mul(getEternityMultBonus(getCurrentEtr()));
    }
    return sanitizeDec(res, 0);
}

function canAscend(){
    let pm = getPrestigeMult();
    let nextPm = getPrestigeGain().pm;
    return Decimal.max(pm, nextPm).gte(1000);
}

function doAscend(){
    if(!canAscend()) return;
    ensurePrestigeData();
    ensureAscensionData();
    ensureMultiplierData();
    let gain = getAscensionExpGain();
    player.prm.points = player.prm.points.add(gain);
    player.prm.ascended = true;
    player.pt.pm = new Decimal(1);
    player.pt.pe = new Decimal(0);
    player.pt.lastScore = new Decimal(0);
    player.points = new Decimal(0);
    for (let k of multiplierOrder) player.p[k] = new Decimal(1);
    for (let k of multiplierOrder) player.p.buyables[buyableConfig[k].id] = new Decimal(0);
}

function isAscensionUnlocked(){
    ensureAscensionData();
    if (player.prm.points.gt(0)) return true;
    for (let i = 1; i <= 4; i++) {
        if (player.prm.buyables[i].gt(0)) return true;
    }
    let pm = getPrestigeMult();
    let nextPm = getPrestigeGain().pm;
    return Decimal.max(pm, nextPm).gte(1000);
}

// ===== 无限系统 =====

function ensureInfinityData() {
    if (!player.inf) player.inf = {};
    player.inf.points = sanitizeDec(player.inf.points, 0);
    player.inf.infinity = sanitizeDec(player.inf.infinity, 0);
    // 🛡️ 存储的 gp 不再每 tick 压回 1e1000，只在极高处防 Infinity；效果软上限由 softCapGP / getEffectiveGP 负责
    player.inf.gp = sanitizeDec(player.inf.gp, 0);
    if (player.inf.gp.gt("1e1000000000")) player.inf.gp = new Decimal("1e1000000000");
    player.inf.ge = sanitizeDec(player.inf.ge, 0.666);
    player.inf.stars = sanitizeDec(player.inf.stars, 0);
    player.inf.stardust = sanitizeDec(player.inf.stardust, 0);
    if (!Array.isArray(player.inf.upgrades)) player.inf.upgrades = [];
    if (player.inf.challenge_broken === undefined) player.inf.challenge_broken = false;
    if (player.inf.lastActiveChallenge === undefined) player.inf.lastActiveChallenge = null;
    player.inf.lastIPGain = sanitizeDec(player.inf.lastIPGain, 0);
    if (!player.inf.generators) player.inf.generators = {};
    if (!player.inf.gens) player.inf.gens = {};
    if (!player.inf.buyables) player.inf.buyables = {};
    for (let i = 1; i <= 10; i++) {
        let id = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25][i-1];
        player.inf.generators[id] = sanitizeDec(player.inf.generators[id], 0);
        player.inf.gens[id] = sanitizeDec(player.inf.gens[id], 0);
    }
    for (let id of [31, 32, 33, 41, 42, 51, 52]) {
        player.inf.buyables[id] = sanitizeDec(player.inf.buyables[id], 0);
    }
}

function hardResetAll() {
    ensureMultiplierData();
    ensurePrestigeData();
    ensureAscensionData();
    ensureInfinityData();
    player.points = new Decimal(0);
    player.pt.pm = new Decimal(1);
    player.pt.pe = new Decimal(0);
    player.pt.lastScore = new Decimal(0);
    player.prm.points = new Decimal(0);
    for (let i = 1; i <= 4; i++) player.prm.buyables[i] = new Decimal(0);
    if (player.p) {
        for (let k of multiplierOrder) player.p[k] = new Decimal(1);
        if (player.p.buyables) for (let k of multiplierOrder) player.p.buyables[buyableConfig[k].id] = new Decimal(0);
    }
    player.inf.gp = new Decimal(0);
    player.inf.stardust = new Decimal(0);
    for (let i = 1; i <= 10; i++) {
        let id = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25][i-1];
        player.inf.gens[id] = new Decimal(player.inf.generators[id] || 0);
    }
}

function getInfinityIP(pts) {
    if (!pts || pts.lt("1.7976e308")) return new Decimal(0);
    let lgs = pts.log10();
    let ipGain;
    if (pts.lt("1e3080")) {
        ipGain = lgs.div(308);
    } else {
        ipGain = new Decimal(10).mul(Decimal.pow(10, lgs.div(308).sub(10)));
    }
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 53)) ipGain = ipGain.mul(2);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 62)) ipGain = ipGain.mul(2.25);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 73)) ipGain = ipGain.mul(1.2);
    let challCount = getChallengesCompleted();
    ipGain = ipGain.mul(1 + challCount);
    if (hasChallenge('inf', 31)) ipGain = ipGain.mul(1.2);
    if (hasChallenge('inf', 33)) ipGain = ipGain.mul(2);
    if (player.inf.upgrades) {
        let upgs = player.inf.upgrades;
        if (upgs.includes(41)) {
            ipGain = ipGain.mul(Decimal.pow(3, 0.1 + challCount / 10));
        }
        if (upgs.includes(43)) {
            let inf = sanitizeDec(player.inf.infinity, 0);
            ipGain = ipGain.mul(new Decimal(1).add(inf.pow(0.1)));
        }
        if (upgs.includes(52)) {
            let p = pts;
            if (p.lt(1)) p = new Decimal(1);
            ipGain = ipGain.mul(p.log10().add(10).pow(0.2221));
        }
    }
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 76)) ipGain = ipGain.mul(2);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 81)) ipGain = ipGain.mul(1.5);
    // 成就67（id 104）：IP 获取 ×67（在指数前生效）
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 104)) {
        ipGain = ipGain.mul(67);
    }
    // 成就62（id 96）：IP 获取 ^1.02
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 96)) {
        ipGain = ipGain.pow(1.02);
    }
    // 成就63（id 97）：IP 获取 ^1.03
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 97)) {
        ipGain = ipGain.pow(1.03);
    }
    // 成就66（id 103）：IP 获取 ^1.05
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 103)) {
        ipGain = ipGain.pow(1.05);
    }
    // 递进核心：每个核心 IP 获取 ×10（永恒里程碑 ms3 后 ×20）
    if (typeof getProgCores === 'function') {
        let cores = getProgCores();
        if (cores.gt(0)) {
            let perCore = (typeof hasMilestone === 'function' && hasMilestone('et', 3)) ? 20 : 10;
            ipGain = ipGain.mul(new Decimal(perCore).pow(cores));
        }
    }
    // 永恒升级11：永恒次数加成 IP 获取，max(1, etr)
    if (player.et && Array.isArray(player.et.upgrades) && player.et.upgrades.includes(11)) {
        let etr = sanitizeDec(player.et.etr, 0).max(1);
        ipGain = ipGain.mul(etr);
    }
    // 26-Chri 版本福利：IP 获取 ×2
    if (typeof VERSION !== 'undefined' && VERSION.num === "1.006") {
        ipGain = ipGain.mul(2);
    }
    // IP 硬上限 1.8e308
    if (ipGain.gt("1.8e308")) ipGain = new Decimal("1.8e308"); return sanitizeDec(ipGain, 0);
}

function getInfinityGain() {
    if (!player.points || player.points.lt("1.7976e308")) return new Decimal(0);
    let infGain = new Decimal(1);
    if (hasChallenge('inf', 33)) infGain = infGain.mul(2);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 66)) infGain = infGain.mul(1.5);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 74)) infGain = infGain.mul(1.1);
    if (player.inf.upgrades && player.inf.upgrades.includes(53)) {
        let pts = player.points;
        if (pts.gt(10)) {
            let lgs = pts.log10();
            if (lgs.gt(1)) {
                let lgLg = lgs.log10();
                if (lgLg.gt(0)) {
                    infGain = infGain.mul(lgLg.pow(0.9));
                }
            }
        }
    }
    // u92：无限获取 ×5
    if (player.inf.upgrades && player.inf.upgrades.includes(92)) infGain = infGain.mul(5);
    // u93：无限获取 ×10
    if (player.inf.upgrades && player.inf.upgrades.includes(93)) infGain = infGain.mul(10);
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 76)) infGain = infGain.mul(2);
    // 星尘购买项42：无限获取 ×(1 + 等级)
    let lvl42 = getStardustBuyableLvl(42);
    if (lvl42.gt(0)) infGain = infGain.mul(new Decimal(1).add(lvl42));
    // 成就 #54（id 85）：无限获取 ×1.5
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 85)) infGain = infGain.mul(1.5);
    // 小游戏成就42：无限获取 ×1.6
    if (typeof hasAchievement === 'function' && hasAchievement('minigame1', 42)) {
        infGain = infGain.mul(1.6);
    }
    // u104：IP 加成无限获取，公式 1 + (lg(ip+1))^0.5
    if (player.inf.upgrades && player.inf.upgrades.includes(104)) {
        let ip = sanitizeDec(player.inf.points, 0);
        let mult = new Decimal(1).add(ip.add(1).log10().pow(0.5));
        if (mult.gt(0) && !mult.isNaN() && mult.isFinite()) {
            infGain = infGain.mul(mult);
        }
    }
    // 永恒加成：无限获取（仅无限次数，不含 IP）
    if (typeof getEternityInfBonus === 'function') {
        infGain = infGain.mul(getEternityInfBonus(getCurrentEtr()));
    }
    return sanitizeDec(infGain, 0);
}

function doInfinityReset() {
    if (!player.points || player.points.lt("1.7976e308")) return;
    ensureInfinityData();
    let ipGain = getInfinityIP(player.points);
    player.inf.points = player.inf.points.add(ipGain);
    if (player.inf.points.gt("1.8e308")) player.inf.points = new Decimal("1.8e308");
    player.inf.lastIPGain = ipGain;
    player.inf.infinity = player.inf.infinity.add(getInfinityGain());
    hardResetAll();
}

// ===== 其他 =====

function getScoreProduct(){
    let prod = new Decimal(1)
    for (let k of multiplierOrder){
        prod = prod.mul(getLayerMultiplier(k))
    }
    prod = prod.mul(getPrestigeMult())
    return prod
}

function getScoreGain(){
    ensureAscensionData();
    ensureInfinityData();
    let baseGain = getScoreProduct().mul(getPrm3Effect()).pow(getGeneralExponent());
    if (player.inf.upgrades) {
        let upgBase;
        if (typeof hasAchievement === 'function' && hasAchievement('ach', 65)) {
            // 成就57（id 91）：×10 提升至 ×1e10
            if (typeof hasAchievement === 'function' && hasAchievement('ach', 91)) {
                upgBase = new Decimal("1e10");
            } else {
                upgBase = new Decimal(10);
            }
        } else {
            upgBase = new Decimal(2);
        }
        baseGain = baseGain.mul(upgBase.pow(player.inf.upgrades.length));
        
        if (player.inf.upgrades.includes(11)) {
            let inf = sanitizeDec(player.inf.infinity, 1);
            if (inf.lt(1)) inf = new Decimal(1);
            baseGain = baseGain.mul(inf);
        }
    }
    if (typeof hasAchievement === 'function' && hasAchievement('ach', 65)) {
        baseGain = baseGain.mul(10);
    }
    if (player.inf.upgrades && player.inf.upgrades.includes(75)) {
        let xp = (player.prm && player.prm.points) || new Decimal(0);
        if (xp.gt(1)) {
            let xpExp;
            if (xp.lte("1.8e308")) {
                xpExp = new Decimal(0.7);
            } else {
                let prm4 = getPrm4Effect();
                xpExp = new Decimal(0.7).add(new Decimal(0.1).mul(prm4.add(1).log10()));
                if (xpExp.gt(5)) xpExp = new Decimal(5);
            }
            baseGain = baseGain.mul(xp.pow(xpExp));
        }
    }
    return baseGain;
}

function getMultiplierDisplay(){
    ensureMultiplierData()
    ensureAscensionData()
    ensureInfinityData()

    let prm3 = getPrm3Effect();
    let prm3Str = '';
    if (prm3.gt(1)) prm3Str = ' * ' + `<span style="color:#4bdc13">${format(prm3)}</span>`;

    let s = '<div class="overlayThing">'
    s += '<div class="overlayThing">当前分数获取：('
    s += multiplierOrder.map(k => `<span style="color:${multiplierColors[k]}">${format(getLayerMultiplier(k))}</span>`).join('*')
    s += '*' + `<span style="color:${prestigeMultColor}">${format(getPrestigeMult())}</span>`
    s += prm3Str
    s += ')^' + `<span style="color:${generalExponentColor}">${format(getGeneralExponent())}</span>`
    s += ' = ' + format(getScoreGain()) + '/s</div>'

    let pts = player.points || new Decimal(0);
    if (pts.lt(1)) pts = new Decimal(1);
    let lgs = pts.log10();
    if (!(lgs instanceof Decimal)) lgs = new Decimal(lgs);
    let progressStr = "";
    let progressColor = "#ff66dd";

    let ip = (player.inf && player.inf.points) || new Decimal(0);
    if (ip.gte(1e154)) {
        let ipSafe = ip.max(1);
        let eterProgress = ipSafe.log10().div(308.25).mul(100).toNumber();
        progressStr = `永恒进度：${eterProgress.toFixed(4)}%`;
        progressColor = "#1992fe";
    } else if (pts.lt("1.8e308")) {
        let infProgress = lgs.div(308.25471556).mul(100).toNumber();
        progressStr = `无限进度：${infProgress.toFixed(4)}%`;
    } else if (pts.lt("1e3080")) {
        let ipProgress = lgs.div(308).log10().mul(100).toNumber();
        progressStr = `无限点数*10进度：${ipProgress.toFixed(4)}%`;
    } else {
        let q = lgs.div(308);
        let frac = q.sub(q.floor());
        let ipProgress = frac.mul(100).toNumber();
        progressStr = `IP*10 progress：${ipProgress.toFixed(4)}%`;
    }

    s += `<div class="overlayThing" style="color:${progressColor}; margin-top: 4px;">${progressStr}</div>`
    s += `<div class="overlayThing" style="color:#ff66dd; margin-top: 2px;">26-Chri版本福利：IP获取×2</div>`
    return s
}
function getMultiplierList() {
    ensureMultiplierData()
    let s = '<div class="overlayThing">'
    s += '<div style="font-size:22px;margin-bottom:8px;">乘数数量</div>'
    s += '<div style="display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;">'
    s += multiplierOrder.map(k => {
        let c = multiplierColors[k]
        return `<div style="white-space:nowrap;">
            ${multiplierNames[k]}：
            <h2 style="color: ${c}; display: inline; margin: 0; text-shadow: 0px 0px 5px ${c};">x${format(getLayerMultiplier(k))}</h2>
        </div>`
    }).join('')
    s += `<div style="white-space:nowrap;">
        声望乘数：
        <h2 style="color: ${prestigeMultColor}; display: inline; margin: 0; text-shadow: 0px 0px 5px ${prestigeMultColor};">x${format(getPrestigeMult())}</h2>
    </div>`
    s += `<div style="white-space:nowrap;">
        通用指数：
        <h2 style="color: ${generalExponentColor}; display: inline; margin: 0; text-shadow: 0px 0px 5px ${generalExponentColor};">${format(getGeneralExponent())}</h2>
    </div>`
    s += '</div>'
    s += '</div>'
    return s
}

function getPointGen() {
    // 主点数 NaN 兜底（关键：防止 NaN 累积污染）
    if (!(player.points instanceof Decimal) || player.points.isNaN() || !player.points.isFinite()) {
        player.points = new Decimal(0);
    }
    if(!canGenPoints()) return new Decimal(0)
    ensureMultiplierData()
    ensurePrestigeData()
    ensureAscensionData()
    let gain = getScoreGain();
    if (inChallenge('inf', 23)) gain = gain.div(5);
    if (!player.inf || !player.inf.challenge_broken) {
        if (!(player.et && player.et.activeChallenge)) {
            if (player.points && player.points.gte(MAX_POINTS)) return new Decimal(0);
        }
    }
    if (!(gain instanceof Decimal) || gain.isNaN() || !gain.isFinite()) return new Decimal(0);
    return gain;
}

function addedPlayerData() { return {} }

var displayThings = [
	function() {
		if(options.ch==undefined && modInfo.internationalizationMod==true){return '<big><br>You should choose your language first<br>你需要先选择语言</big>'}
		return '<div class="res">'+displayThingsRes()+'</div><br><div class="vl2"></div></span>'
	}
]

function displayThingsRes() {
    let s = '点数：' + format(player.points);
    if (player.inf && player.inf.infinity && player.inf.infinity.gte(1)) {
        let ip = (player.inf && player.inf.points) || new Decimal(0);
        let inf = (player.inf && player.inf.infinity) || new Decimal(0);
        s += ' ｜无限点数：' + format(ip);
        s += ' ｜无限：' + format(inf);
    }
    if (typeof getProgCores === 'function' && getProgCores().gt(0)) {
        s += ' ｜递进核心：' + formatWhole(getProgCores());
    }
    if (player.et && player.et.etr && player.et.etr.gte(1)) {
        s += '<br>永恒点数：' + format(player.et.points) + ' ｜永恒：' + formatWhole(player.et.etr);
    }
    s += '<br>版本：' + (typeof VERSION !== 'undefined' ? VERSION.name : '') + ' (' + (typeof VERSION !== 'undefined' ? VERSION.num : '') + ')';
    return s
}

function isEndgame() {
	return player.inf && player.inf.points.gte("1.8e308");
}

function getPointsDisplay(){
	let a = ''
	if(player.devSpeed && player.devSpeed!=1){
		a += options.ch ? '<br>时间加速: '+format(player.devSpeed)+'x' : '<br>Dev Speed: '+format(player.devSpeed)+'x'
	}
	if(player.offTime!==undefined){
		a += options.ch ? '<br>离线加速剩余时间: '+formatTime(player.offTime.remain) : '<br>Offline Time: '+formatTime(player.offTime.remain)
	}
	a += '<br>'
	if(!(options.ch==undefined && modInfo.internationalizationMod==true)){
		a += `<span class="overlayThing">${(i18n("你有", "You have", false))} <h2 class="overlayThing" id="points"> ${format(player.points)}</h2> ${i18n(modInfo.pointsName, modInfo.pointsNameI18N)}</span>`
		if(canGenPoints()){
			a += `<br><span class="overlayThing">(`+(tmp.other.oompsMag != 0 ? format(tmp.other.oomps) + " OoM" + (tmp.other.oompsMag < 0 ? "^OoM" : tmp.other.oompsMag > 1 ? "^" + tmp.other.oompsMag : "") + "s" : formatSmall(getPointGen()))+`/sec)</span>`
		}
		a += `<div style="margin-top: 3px"></div>`
		a += getMultiplierDisplay()
	}
	a += tmp.displayThings
	a += '<br><br>'
	return a
}

var backgroundStyle = {}
function maxTickLength() { return(3600) }

function fixOldSave(oldVersion) {
    ensureMultiplierData()
    ensurePrestigeData()
    ensureAscensionData()
    ensureInfinityData()
    if (!player.inf || !player.inf.challenge_broken) {
        if (player.points && player.points.gt(MAX_POINTS)) {
            player.points = new Decimal(MAX_POINTS);
        }
    }
    if (player.inf && player.inf.points && player.inf.points.gt("1.8e308")) {
        player.inf.points = new Decimal("1.8e308");
    }
}