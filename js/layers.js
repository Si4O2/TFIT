addLayer("ach", {
    name: "成就",
    symbol: "成就",
    position: -2,
    row: 0,
    color: "#f1c40f",
    type: "none",
    startData() { return { unlocked: true, points: new Decimal(0), ms: {} }},
    layerShown(){ return true },
    milestones: {
        0: {
            requirementDescription: "拥有成就 3",
            effectDescription: "觉得游戏速度很慢？获得成就3后按下按钮使游戏速度+1x（在常规速度下这个游戏是平衡的）",
            done() { return hasAchievement('ach', 13) }
        },
        1: {
            requirementDescription: "拥有成就 15",
            effectDescription: "觉得无限墙很大？获得成就15后按下按钮分别使游戏速度+2x +3x（过快的速度可能会使游戏失去平衡）",
            done() { return hasAchievement('ach', 31) }
        },
        2: {
            requirementDescription: "拥有成就 28",
            effectDescription: "达到无限（Ach.28）后，你可以按下按钮使游戏速度+5x",
            done() { return hasAchievement('ach', 47) }
        },
        3: {
            requirementDescription: "获得成就 54",
            effectDescription: "仰望星空 在宇宙中外还有无尽的奥秘 获得成就54后可使游戏速度+10x",
            done() { return hasAchievement('ach', 85) }
        },
        100: {
            requirementDescription: "完成成就 28",
            effectDescription: "离线时间存储上限变为 1 小时",
            done() { return hasAchievement('ach', 47) }
        },
        101: {
            requirementDescription: "完成成就 54",
            effectDescription: "离线时间存储上限变为 2 小时",
            done() { return hasAchievement('ach', 85) }
        },
        4: {
            requirementDescription: "获得成就 69",
            effectDescription: "永恒的尽头是什么...达成成就69后可使游戏速度+15x",
            done() { return hasAchievement('ach', 106) }
        },
        102: {
            requirementDescription: "获得成就 69",
            effectDescription: "离线时间存储上限变为 3 小时",
            done() { return hasAchievement('ach', 106) }
        }
    },
    clickables: {
        11: {
            title() { return "加速 I (+1x)<br>" + (player.ach.ms?.ms0 ? "已开启" : "已关闭"); },
            canClick() { return hasAchievement('ach', 13); },
            onClick() { if (!player.ach.ms) player.ach.ms = {}; player.ach.ms.ms0 = !player.ach.ms.ms0; }
        },
        12: {
            title() { return "加速 II (+2x)<br>" + (player.ach.ms?.ms1_2 ? "已开启" : "已关闭"); },
            canClick() { return hasAchievement('ach', 31); },
            onClick() { if (!player.ach.ms) player.ach.ms = {}; player.ach.ms.ms1_2 = !player.ach.ms.ms1_2; }
        },
        13: {
            title() { return "加速 II (+3x)<br>" + (player.ach.ms?.ms1_3 ? "已开启" : "已关闭"); },
            canClick() { return hasAchievement('ach', 31); },
            onClick() { if (!player.ach.ms) player.ach.ms = {}; player.ach.ms.ms1_3 = !player.ach.ms.ms1_3; }
        },
        14: {
            title() { return "加速 III (+5x)<br>" + (player.ach.ms?.ms2 ? "已开启" : "已关闭"); },
            canClick() { return hasAchievement('ach', 47); },
            onClick() { if (!player.ach.ms) player.ach.ms = {}; player.ach.ms.ms2 = !player.ach.ms.ms2; }
        },
        15: {
            title() { return "加速 IV (+10x)<br>" + (player.ach.ms?.ms3 ? "已开启" : "已关闭"); },
            canClick() { return hasAchievement('ach', 85); },
            onClick() { if (!player.ach.ms) player.ach.ms = {}; player.ach.ms.ms3 = !player.ach.ms.ms3; }
        },
        16: {
            title() { return "加速 VI (+15x)<br>" + (player.ach.ms?.ms4 ? "已开启" : "已关闭"); },
            canClick() { return hasAchievement('ach', 106); },
            onClick() { if (!player.ach.ms) player.ach.ms = {}; player.ach.ms.ms4 = !player.ach.ms.ms4; }
        }
    },
    update(diff) {
        if (!player.ach.ms) player.ach.ms = {};
        let bonus = 0;
        if (player.ach.ms.ms0) bonus += 1;
        if (player.ach.ms.ms1_2) bonus += 2;
        if (player.ach.ms.ms1_3) bonus += 3;
        if (player.ach.ms.ms2) bonus += 5;
        if (player.ach.ms.ms3) bonus += 10;
        if (player.ach.ms.ms4) bonus += 15;
        player.devSpeed = 1 + bonus;
    },
    microtabs: {
        main: {
            "成就": {
                content: [
                    ["display-text", function() {
                        let achConfig = layers.ach.achievements;
                        let achIds = Object.keys(achConfig).filter(k => !isNaN(k));
                        let total = achIds.length;
                        let count = achIds.filter(id => hasAchievement('ach', id)).length;
                        return `<div style="font-size:20px;font-weight:bold;color:#f1c40f;margin-bottom:10px;">已完成成就：<h2 style="color: #f1c40f; display: inline; margin: 0; text-shadow: 0px 0px 5px #f1c40f;">${count}</h2> / <h2 style="color: #f1c40f; display: inline; margin: 0; text-shadow: 0px 0px 5px #f1c40f;">${total}</h2></div>`;
                    }],
                    "achievements"
                ]
            },
            "变速里程碑": {
                content: [
                    ["milestones", [0, 1, 2, 3, 4]],
                    ["display-text", "<br><div style='color:#aaa;'>点击下方原版按钮切换速度加成</div>"],
                    ["row", [["clickable", 11]]],
                    ["row", [["clickable", 12], ["clickable", 13]]],
                    ["row", [["clickable", 14], ["clickable", 15]]],
                    ["row", [["clickable", 16]]]
                ]
            },
            "离线里程碑": {
                content: [
                    ["milestones", [100, 101, 102]]
                ]
            }
        }
    },
    achievements: {
        rows: 11, cols: 7,
        11: { name: "1.一百万", tooltip: "达到 1,000,000 分", done() { return player.points.gte(1e6) }, unlocked: () => true },
        12: { name: "2.100级", tooltip: "红色乘数工厂达到 100 级", done() { return _getBuyLvl(11).gte(100) }, unlocked: () => true },
        13: { name: "3.转生", tooltip: "完成一次转生（pm > 1）", done() { return getPrestigeMult().gt(1) }, unlocked: () => true },
        14: { name: "4.RGB", tooltip: "购买一次蓝色乘数工厂", done() { return _getBuyLvl(22).gte(1) }, unlocked: () => true },
        15: { name: "5.超过一千", tooltip: "任意乘数大于 1000", done() { return multiplierOrder.some(k => getLayerMultiplier(k).gt(1000)) }, unlocked: () => true },
        16: { name: "6.200级", tooltip: "红色乘数工厂达到 200 级", done() { return _getBuyLvl(11).gte(200) }, unlocked: () => true },
        17: { name: "7.准备大促销", tooltip: "声望乘数达到 1000", done() { return getPrestigeMult().gte(1000) }, unlocked: () => true },
        21: { name: "8.有力气", tooltip: "普通指数达到 1.1", done() { return getGeneralExponent().gte(1.1) }, unlocked: () => true },
        22: { name: "9.拾色之旅", tooltip: "白色乘数工厂达到 1 级", done() { return _getBuyLvl(25).gte(1) }, unlocked: () => true },
        23: { name: "10.大！促！销！", tooltip: "任意一个晋升购买项达到一级<br><br>奖励：每种颜色乘数获取 x1.05", done() { return [1,2,3,4].some(i => getPrmLvl(i).gte(1)) }, unlocked: () => true },
        24: { name: "11.百产", tooltip: "任意一种颜色乘数获取 >= 100/s", done() { return multiplierOrder.some(k => getMultiplierGain(k).gte(100)) }, unlocked: () => true },
        25: { name: "12.大乘数", tooltip: "声望乘数 pm 达到 1,000,000", done() { return getPrestigeMult().gte(1e6) }, unlocked: () => true },
        26: { name: "13.五小时后", tooltip: "任意一个晋升项达到 5 级<br><br>奖励：所有颜色乘数获取 x1.05", done() { return [1,2,3,4].some(i => getPrmLvl(i).gte(5)) }, unlocked: () => true },
        27: { name: "14.更有力气了", tooltip: "普通指数达到 1.2<br><br>奖励：可以最大购买各种乘数购买项", done() { return getGeneralExponent().gte(1.2) }, unlocked: () => true },
        31: { name: "15.20%无限", tooltip: "无限进度达到 20%<br><br>奖励：所有颜色乘数获取速度 x1.1", done() { return player.points.gte("4.47655e61") }, unlocked: () => true },
        32: { name: "16.超多经验", tooltip: "晋升经验达到 1,000,000<br><br>奖励：晋升4效果 x1.03", done() { return player.prm && player.prm.points.gte(1e6) }, unlocked: () => true },
        33: { name: "17.好样的", tooltip: "四个晋升项目均达到 20 级<br><br>奖励：晋升4指数+0.04", done() { return [1,2,3,4].every(i => getPrmLvl(i).gte(20)) }, unlocked: () => true },
        34: { name: "18.无声望推进", tooltip: "在不进行声望的情况下获得 1e50 分<br><br>奖励：晋升3效果底数+0.05，pm获取^1.01", done() { return getPrestigeMult().eq(1) && player.pt && player.pt.pe.eq(0) && player.points.gte("1e50") }, unlocked: () => true },
        35: { name: "19.power fulllllll", tooltip: "普通指数达到 1.3<br><br>奖励：普通指数+0.01", done() { return getGeneralExponent().gte(1.3) }, unlocked: () => true },
        36: { name: "20.Googol！", tooltip: "达到 1e100 分。你需要放置一段时间。<br><br>奖励：每一个成就为晋升3效果底数提供+0.01", done() { return player.points.gte("1e100") }, unlocked: () => true },
        37: { name: "21.500级", tooltip: "红色乘数工厂达到 500 级<br><br>奖励：红色乘数工厂价格倍率基础-0.03", done() { return _getBuyLvl(11).gte(500) }, unlocked: () => true },
        41: { name: "22.轻松百万", tooltip: "在不转生情况下进行晋升并获取1000000晋升经验<br><br>奖励：晋升购买项价格基础-0.12", done() { return player.pt && player.pt.pm.eq(1) && player.pt.pe.eq(0) && getAscensionExpGain().gte(1e6) }, unlocked: () => true },
        42: { name: "23.power attack！", tooltip: "普通指数达到 1.55<br><br>奖励：普通指数+0.02", done() { return getGeneralExponent().gte(1.55) }, unlocked: () => true },
        43: { name: "24.半程无限", tooltip: "无限进度达到50%（分数达到 2^512）", done() { return player.points.gte(new Decimal(2).pow(512)) }, unlocked: () => true },
        44: { name: "25.太爽了", tooltip: "前三种颜色乘数工厂均达到600级以上<br><br>奖励：前三种颜色乘数获取^1.03", done() { return _getBuyLvl(11).gte(600) && _getBuyLvl(12).gte(600) && _getBuyLvl(13).gte(600) }, unlocked: () => true },
        45: { name: "26.rainbow！", tooltip: "每种颜色乘数产量达到 10000/s<br><br>奖励：每种乘数获取速度^1.01", done() { return multiplierOrder.every(k => getMultiplierGain(k).gte(10000)) }, unlocked: () => true },
        46: { name: "27.有力气^2", tooltip: "pe 达到 1<br><br>奖励：pe加成pm获取（在1以后）", done() { return player.pt && player.pt.pe.gte(1) }, unlocked: () => true },
        47: { name: "28.无限！", tooltip: "达到 1.7976e308 分", done() { return player.points.gte("1.7976e308") }, unlocked: () => true },
        51: { name: "29.Qol！", tooltip: "开启所有乘数工厂自动购买<br><br>奖励：红色乘数工厂和g1效率*1.2<br>现在购买颜色乘数工厂不再消耗分数", done() { return player.auto && [11, 12, 13, 14, 15, 21, 22, 23, 24, 25].every(id => player.auto[id] === true); }, unlocked: () => true },
        52: { name: "30.e616？", tooltip: "达到两次无限", done() { return player.inf && player.inf.infinity.gte(2); }, unlocked: () => true },
        53: { name: "31.数量很多", tooltip: "达到五次无限<br><br>奖励：IP获取x2", done() { return player.inf && player.inf.infinity.gte(5); }, unlocked: () => true },
        54: { name: "32.很有挑战性", tooltip: "解锁无限挑战", done() { return hasUpgrade('inf', 22); }, unlocked: () => true },
        55: { name: "33.第一个问题解决了", tooltip: "完成无限挑战 1", done() { return hasChallenge('inf', 11); }, unlocked: () => true },
        56: { name: "34.下一世代", tooltip: "拥有 10 gp", done() { return player.inf && player.inf.gp.gte(10); }, unlocked: () => true },
        57: { name: "35.生产更多", tooltip: "拥有 1000 gp<br><br>奖励：g1效率 * 1.2", done() { return player.inf && player.inf.gp.gte(1000); }, unlocked: () => true },
        61: { name: "36.反物质维度", tooltip: "购买 1 个 g2", done() { return player.inf && player.inf.generators[12].gte(1); }, unlocked: () => true },
        62: { name: "37.九分之四", tooltip: "完成无限挑战 4<br><br>奖励：IP获取 * 2.25", done() { return hasChallenge('inf', 21); }, unlocked: () => true },
        63: { name: "38.再多一点qol", tooltip: "解锁晋升自动化", done() { return hasUpgrade('inf', 31); }, unlocked: () => true },
        64: { name: "39.字节无限", tooltip: "达到 256 无限", done() { return player.inf && player.inf.infinity.gte(256); }, unlocked: () => true },
        65: { name: "40.击碎它！", tooltip: "打破无限<br><br>奖励：点数获取 * 10<br>每个无限升级的分数增益由 ×2 提升为 ×10", done() { return player.inf && player.inf.challenge_broken; }, unlocked: () => true },
        66: { name: "41.更上一层楼", tooltip: "达到 1e1000 分数<br><br>奖励：无限获取 ×1.5", done() { return player.points.gte("1e1000") }, unlocked: () => true },
        67: { name: "42.powerfully", tooltip: "获得 1e20 gp", done() { return player.inf && player.inf.gp.gte("1e20") }, unlocked: () => true },
        71: { name: "43.千万强化", tooltip: "达到 10002221 IP<br><br>奖励：十种颜色乘数工厂获得 +12 免费等级（不影响价格）", done() { return player.inf && player.inf.points.gte(10002221) }, unlocked: () => true },
        72: { name: "44.第四生成器", tooltip: "购买一个 g4", done() { return player.inf && player.inf.generators[14].gte(1); }, unlocked: () => true },
        73: { name: "45.两千指数", tooltip: "达到 1e2000 分数<br><br>奖励：IP获取 ×1.2", done() { return player.points.gte("1e2000") }, unlocked: () => true },
        74: { name: "46.莫比乌斯", tooltip: "达到 5000 无限<br><br>奖励：无限获取 ×1.1", done() { return player.inf && player.inf.infinity.gte(5000) }, unlocked: () => true },
        75: { name: "47.无限经验", tooltip: "达到 1.8e308 晋升经验<br><br>奖励：晋升经验获取 ^1.05", done() { return player.prm && player.prm.points.gte("1.8e308") }, unlocked: () => true },
        76: { name: "48.通胀时代", tooltip: "达到 1e3080 分数<br><br>奖励：所有颜色乘数工厂、生成器效率、IP 和无限获取 ×2", done() { return player.points.gte("1e3080") }, unlocked: () => true },
        77: { name: "49.一次一百万", tooltip: "单次无限重置中获取的 IP 达到 1,000,000", done() { return player.inf && player.inf.lastIPGain && player.inf.lastIPGain.gte(1e6) }, unlocked: () => true },
        81: { name: "50.这真的合理吗", tooltip: "达到 1e3500 分数<br><br>奖励：IP 获取 ×1.5", done() { return player.points.gte("1e3500") }, unlocked: () => true },
        82: { name: "51.你能刚好拥有50个吗？", tooltip: "获得 50 个成就（任意 50 个）<br><br>奖励：每个已完成的成就加成所有生成器效果 ×1.02<br>公式：1.02^已完成成就数", done() { return getAchievementsCompleted() >= 50 }, unlocked: () => true },
        83: { name: "52.IP越来越大", tooltip: "达到 1e15 IP", done() { return player.inf && player.inf.points.gte("1e15") }, unlocked: () => true },
        84: { name: "53.这生成器太有力量了", tooltip: "生成器指数达到 1<br><br>奖励：生成器指数在大于 1 时加成通用指数", done() { return getEffectiveGE().gte(1) }, unlocked: () => true },
        85: { name: "54.仰望星空", tooltip: "解锁星星（购买 u91）<br><br>奖励：无限获取 ×1.5", done() { return hasUpgrade('inf', 91) }, unlocked: () => true },
        86: { name: "55.漂亮的星尘", tooltip: "获得 1000 星尘<br><br>奖励：无限次数加成星尘", done() { return player.inf && player.inf.stardust.gte(1000); }, unlocked: () => true },
        87: { name: "56.百指红圈", tooltip: "红色乘数达到 1e100<br><br>奖励：红色乘数工厂效率^1.02", done() { return getLayerMultiplier('red').gte("1e100"); }, unlocked: () => true },
        91: { name: "57.还有？", tooltip: "购买无限升级 92<br><br>奖励：每个无限升级提供的分数增益由 ×10 提升至 ×1e10", done() { return hasUpgrade('inf', 92); }, unlocked: () => true },
        92: { name: "58.星星越积越多", tooltip: "购买 5 颗星星<br><br>奖励：星尘获取自增", done() { return player.inf && player.inf.stars.gte(5); }, unlocked: () => true },
        93: { name: "59.疯狂通胀", tooltip: "获得 1e63 IP", done() { return player.inf && player.inf.points.gte("1e63") }, unlocked: () => true },
        94: { name: "60.全部觉醒", tooltip: "购买 g10<br><br>奖励：g10 效率提升 30%", done() { return player.inf && player.inf.generators[25].gte(1) }, unlocked: () => true },
        95: { name: "61.又变快了", tooltip: "获得 1e93 IP", done() { return player.inf && player.inf.points.gte("1e93") }, unlocked: () => true },
        96: { name: "62.没完了是吧", tooltip: "购买无限升级 101<br><br>奖励：IP 获取 ^1.02", done() { return hasUpgrade('inf', 101); }, unlocked: () => true },
        97: { name: "63.何时结束折磨", tooltip: "达到 1e130 IP<br><br>奖励：IP 获取 ^1.03", done() { return player.inf && player.inf.points.gte("1e130") }, unlocked: () => true },
        101: { name: "64.无限天堂", tooltip: "无限次数达到 1e9<br><br>奖励：无限次数加成星尘获取", done() { return player.inf && player.inf.infinity.gte("1e9") }, unlocked: () => true },
        102: { name: "65.半程无限", tooltip: "获得 1.34e154 IP", done() { return player.inf && player.inf.points.gte("1.34e154") }, unlocked: () => true },
        103: { name: "66.疑似复制器", tooltip: "递进能量达到 1e9<br><br>奖励：IP 获取 ^1.05", done() { return player.prog && player.prog.points.gte("1e9") }, unlocked: () => true },
        104: { name: "67.你不用担心它会被重置", tooltip: "获得 1 递进核心<br><br>奖励：IP 获取 ×67（在指数前生效）", done() { return player.prog && player.prog.cores.gte(1) }, unlocked: () => true },
        105: { name: "68.快结束了吗", tooltip: "获得 6 递进核心", done() { return player.prog && player.prog.cores.gte(6) }, unlocked: () => true },
        106: { name: "69.永恒......", tooltip: "达到 1.8e308 IP", done() { return player.inf && player.inf.points.gte("1.8e308") }, unlocked: () => true },
        107: { name: "70.双倍永恒", tooltip: "达到 2 次永恒", done() { return player.et && player.et.etr && player.et.etr.gte(2) }, unlocked: () => true },
        111: { name: "71.永恒升级", tooltip: "购买一个永恒升级", done() { return player.et && player.et.upgrades && player.et.upgrades.length >= 1; }, unlocked: () => true },
        112: { name: "72.四边形", tooltip: "达到 4 次永恒", done() { return player.et && player.et.etr && player.et.etr.gte(4) }, unlocked: () => true },
        113: { name: "73.永恒挑战", tooltip: "解锁永恒挑战", done() { return typeof hasMilestone === 'function' && hasMilestone('et', 4); }, unlocked: () => true },
        114: { name: "74.十万指数！", tooltip: "点数达到 1e100000", done() { return player.points.gte("1e100000"); }, unlocked: () => true },
    },
    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        ["microtabs", "main"]
    ],
})

addLayer("基础", {
    name: "sideLayer1",
    position: -1,
    row: 0,
    symbol() {return '↓ 基础 ↓'},
    symbolI18N() {return '↓ layer 1 ↓'},
    small: true,
    nodeStyle: {"font-size": "15px", "height": "30px"},
    startData() { return { unlocked: true, points: new Decimal(0) }},
    color: "#fefefe",
    type: "none",
    tooltip(){return false},
    layerShown(){return layerDisplayTotal(['p', 'pt'])},
    tabFormat: [["display-text", function() { return getPointsDisplay() }]],
})

addLayer("auto", {
    name: "自动化",
    symbol: "自动化",
    position: -3,
    row: 0,
    color: "#fefefe",
    type: "none",
    startData() { return { 
        unlocked: true, points: new Decimal(0),
        11: false, 12: false, 13: false, 14: false, 15: false,
        21: false, 22: false, 23: false, 24: false, 25: false,
                31: false, 32: false, 33: false, 
            41: false, 42: false, 43: false, 44: false, 45: false,
            51: false, 52: false, 53: false, 54: false, 55: false
    }},
    layerShown() { return hasUpgrade('inf', 11); }, 
    update(diff) {
        if (player.inf && player.inf.upgrades && player.inf.upgrades.includes(21)) {
            if (player.auto && player.auto[31]) {
                ensurePrestigeData();
                if (canPrestige()) {
                    let gain = getPrestigeGain();
                    if (player.pt.pm.lt(gain.pm) || player.pt.pe.lt(gain.pe)) {
                        doPrestigeReset();
                    }
                }
            }
        }
        if (player.inf && player.inf.upgrades && player.inf.upgrades.includes(31)) {
            if (player.auto && player.auto[32]) {
                ensureAscensionData();
                let gain = getAscensionExpGain().mul(diff);
                player.prm.points = player.prm.points.add(gain);
                
                let inIC32 = inChallenge('inf', 32);
                let inIC1 = inChallenge('inf', 11);
                
                let base = (typeof hasAchievement === 'function' && hasAchievement('ach', 41)) ? new Decimal(1.88) : new Decimal(2);
                if (hasChallenge('inf', 32)) base = base.sub(0.13);
                let baseLog = base.log10();
                let maxLvl;
                if (player.prm.points.gt(0)) {
                    maxLvl = player.prm.points.log10().div(baseLog).floor().add(1);
                } else {
                    maxLvl = new Decimal(0);
                }
                if (maxLvl.lt(0)) maxLvl = new Decimal(0);
                if (maxLvl.isNaN() || !maxLvl.isFinite()) maxLvl = new Decimal(0);
                
                for (let i = 1; i <= 4; i++) {
                    if (inIC32) break;
                    if (inIC1 && (i === 2 || i === 4)) continue;
                    let lvl = getPrmLvl(i);
                    if (maxLvl.gt(lvl)) player.prm.buyables[i] = maxLvl;
                }
            }
        }
        // 永恒里程碑 11：自动购买无限升级
        if (typeof hasMilestone === 'function' && hasMilestone('et', 11)) {
            if (player.auto && player.auto[33]) {
                let infUpgradeList = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 31, 32, 33, 34, 35, 41, 42, 43, 44, 45, 51, 52, 53, 54, 55, 61, 62, 63, 64, 65, 71, 72, 73, 74, 75, 81, 82, 83, 84, 85, 91, 92, 93, 94, 95, 101, 102, 103, 104, 105];
                for (let id of infUpgradeList) {
                    if (hasUpgrade('inf', id)) continue;
                    let u = layers.inf.upgrades[id];
                    if (!u) continue;
                    if (u.unlocked && !u.unlocked()) continue;
                    if (canAffordUpgrade('inf', id)) {
                        buyUpgrade('inf', id);
                    }
                }
            }
        }
                // 永恒里程碑 5：按按钮自动购买对应无限生成器（不消耗 IP）
        if (typeof hasMilestone === 'function' && hasMilestone('et', 5)) {
            let genButtonMap = [
                { btn: 41, pid: 11 }, { btn: 42, pid: 12 }, { btn: 43, pid: 13 }, { btn: 44, pid: 14 }, { btn: 45, pid: 15 },
                { btn: 51, pid: 21 }, { btn: 52, pid: 22 }, { btn: 53, pid: 23 }, { btn: 54, pid: 24 }, { btn: 55, pid: 25 }
            ];
            ensureInfinityData();
            for (let entry of genButtonMap) {
                if (!player.auto[entry.btn]) continue;
                let pid = entry.pid;
                let lvl = sanitizeDec(player.inf.generators[pid], 0);
                let price = getInfBuyablePrice(pid, lvl);
                if (player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price)) {
                    // 不扣 IP，仅加等级与数量
                    player.inf.generators[pid] = lvl.add(1);
                    let curGens = sanitizeDec(player.inf.gens[pid], 0);
                    player.inf.gens[pid] = curGens.add(1);
                }
            }
        }
    },
    clickables: {
        11: {
            title() { return "红色乘数工厂"; },
            display() { return `红色乘数工厂<br>自动购买已${player.auto[11] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[11] = !player.auto[11]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        12: {
            title() { return "橙色乘数工厂"; },
            display() { return `橙色乘数工厂<br>自动购买已${player.auto[12] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[12] = !player.auto[12]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        13: {
            title() { return "黄色乘数工厂"; },
            display() { return `黄色乘数工厂<br>自动购买已${player.auto[13] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[13] = !player.auto[13]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        14: {
            title() { return "绿色乘数工厂"; },
            display() { return `绿色乘数工厂<br>自动购买已${player.auto[14] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[14] = !player.auto[14]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        15: {
            title() { return "蓝绿色乘数工厂"; },
            display() { return `蓝绿色乘数工厂<br>自动购买已${player.auto[15] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[15] = !player.auto[15]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        21: {
            title() { return "青色乘数工厂"; },
            display() { return `青色乘数工厂<br>自动购买已${player.auto[21] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[21] = !player.auto[21]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        22: {
            title() { return "蓝色乘数工厂"; },
            display() { return `蓝色乘数工厂<br>自动购买已${player.auto[22] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[22] = !player.auto[22]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        23: {
            title() { return "紫色乘数工厂"; },
            display() { return `紫色乘数工厂<br>自动购买已${player.auto[23] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[23] = !player.auto[23]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        24: {
            title() { return "粉色乘数工厂"; },
            display() { return `粉色乘数工厂<br>自动购买已${player.auto[24] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[24] = !player.auto[24]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        25: {
            title() { return "白色乘数工厂"; },
            display() { return `白色乘数工厂<br>自动购买已${player.auto[25] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            canClick() { return true; },
            onClick() { player.auto[25] = !player.auto[25]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        31: {
            title() { return "自动声望"; },
            display() { return `自动声望<br>已${player.auto[31] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            unlocked() { return hasUpgrade('inf', 21); },
            canClick() { return true; },
            onClick() { player.auto[31] = !player.auto[31]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        32: {
            title() { return "自动晋升"; },
            display() { return `自动晋升<br>已${player.auto[32] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            unlocked() { return hasUpgrade('inf', 31); },
            canClick() { return true; },
            onClick() { player.auto[32] = !player.auto[32]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
        33: {
            title() { return "自动购买无限升级"; },
            display() { return `已${player.auto[33] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
            unlocked() { return hasMilestone('et', 11); },
            canClick() { return true; },
            onClick() { player.auto[33] = !player.auto[33]; },
            style() { return { "width": "150px", "height": "60px", "font-size": "14px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
        },
                41: {
                title() { return "自动购买 g1"; },
                display() { return `自动购买 g1<br>已${player.auto[41] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[41] = !player.auto[41]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            42: {
                title() { return "自动购买 g2"; },
                display() { return `自动购买 g2<br>已${player.auto[42] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[42] = !player.auto[42]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            43: {
                title() { return "自动购买 g3"; },
                display() { return `自动购买 g3<br>已${player.auto[43] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[43] = !player.auto[43]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            44: {
                title() { return "自动购买 g4"; },
                display() { return `自动购买 g4<br>已${player.auto[44] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[44] = !player.auto[44]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            45: {
                title() { return "自动购买 g5"; },
                display() { return `自动购买 g5<br>已${player.auto[45] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[45] = !player.auto[45]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            51: {
                title() { return "自动购买 g6"; },
                display() { return `自动购买 g6<br>已${player.auto[51] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[51] = !player.auto[51]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            52: {
                title() { return "自动购买 g7"; },
                display() { return `自动购买 g7<br>已${player.auto[52] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[52] = !player.auto[52]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            53: {
                title() { return "自动购买 g8"; },
                display() { return `自动购买 g8<br>已${player.auto[53] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[53] = !player.auto[53]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            54: {
                title() { return "自动购买 g9"; },
                display() { return `自动购买 g9<br>已${player.auto[54] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[54] = !player.auto[54]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
            55: {
                title() { return "自动购买 g10"; },
                display() { return `自动购买 g10<br>已${player.auto[55] ? "<span style='color:#7fff7f;'>开启</span>" : "<span style='color:#ff7f7f;'>关闭</span>"}`; },
                unlocked() { return hasMilestone('et', 5); },
                canClick() { return true; },
                onClick() { player.auto[55] = !player.auto[55]; },
                style() { return { "width": "150px", "height": "60px", "font-size": "13px", "color": "#fefefe", "background-color": "#1a1a1a", "border": "2px solid #555", "border-radius": "8px" }; }
            },
    },
    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        ["display-text", "<div style='color:#fefefe; font-size:18px; margin-bottom:10px;'>点击以切换自动购买开关</div>"],
        ["row", [["clickable", 11], ["clickable", 12], ["clickable", 13], ["clickable", 14], ["clickable", 15]]],
        ["row", [["clickable", 21], ["clickable", 22], ["clickable", 23], ["clickable", 24], ["clickable", 25]]],
        ["display-text", "<br>"],
                ["row", [["clickable", 31], ["clickable", 32], ["clickable", 33]]],
        ["row", [["clickable", 41], ["clickable", 42], ["clickable", 43], ["clickable", 44], ["clickable", 45]]],
        ["row", [["clickable", 51], ["clickable", 52], ["clickable", 53], ["clickable", 54], ["clickable", 55]]]
    ]
})

addLayer("infsmall", {
    name: "infsmall",
    position: -1,
    row: 3,
    symbol() {return '↓ 无限 ↓'},
    symbolI18N() {return '↓ Infinity ↓'},
    small: true,
    nodeStyle: {"font-size": "15px", "height": "30px"},
    startData() { return { unlocked: true, points: new Decimal(0) } },
    color: "#fefefe",
    type: "none",
    tooltip(){return false},
    layerShown(){ return hasAchievement('ach', 47) || hasMilestone('et', 1); },
    tabFormat: []
})

var _pBuyables = { rows: 2, cols: 5 };
for (let k of multiplierOrder) {
    let cfg = buyableConfig[k];
    let key = k;
    let bid = cfg.id;

    _pBuyables[bid] = {
        title: multiplierNames[key] + "工厂",
        cost(x) { return getBuyablePrice(key, x); },
        display() {
            let lvl = _getBuyLvl(bid);
            let eff = getMultiplierGain(key);
            let price = getBuyablePrice(key, lvl);
            let c = multiplierColors[key];

            return `<div>等级：${formatWhole(lvl)}</div>
                <div>每秒 +${format(eff)} ${multiplierNames[key]}</div>
                <div>价格：${format(price)} 点数</div>`;
        },
        canAfford() {
            if (inChallenge('inf', 33) && bid > 14) return false;
            let lvl = _getBuyLvl(bid);
            let price = getBuyablePrice(key, lvl);
            if (!player.points || player.points.isNaN() || !player.points.isFinite()) return false;
            return player.points.gte(price);
        },
        buy() {
            if (inChallenge('inf', 33) && bid > 14) return;
            let lvl = _getBuyLvl(bid);
            let price = getBuyablePrice(key, lvl);
            if (!player.points || player.points.isNaN() || !player.points.isFinite()) return;
            if (!player.points.gte(price)) return;
            let noCost = (typeof hasAchievement === 'function' && hasAchievement('ach', 51));
            if (typeof hasAchievement === 'function' && hasAchievement('ach', 27)) {
                let count = 0;
                while (player.points.gte(price) && count < 10000) {
                    if (!noCost) player.points = player.points.sub(price);
                    lvl = lvl.add(1);
                    count++;
                    price = getBuyablePrice(key, lvl);
                }
                _setBuyLvl(bid, lvl);
            } else {
                if (!noCost) player.points = player.points.sub(price);
                _setBuyLvl(bid, lvl.add(1));
            }
        },
    };
}

addLayer("p", {
    name: "乘数",
    symbol: "乘数",
    symbolI18N: "Prestige",
    position: 0,
    row: 0,
    startData() { return {
        unlocked: true, points: new Decimal(0),
        red: new Decimal(1), orange: new Decimal(1), yellow: new Decimal(1), green: new Decimal(1), teal: new Decimal(1),
        cyan: new Decimal(1), blue: new Decimal(1), purple: new Decimal(1), pink: new Decimal(1), white: new Decimal(1),
        buyables: { 11: new Decimal(0), 12: new Decimal(0), 13: new Decimal(0), 14: new Decimal(0), 15: new Decimal(0), 21: new Decimal(0), 22: new Decimal(0), 23: new Decimal(0), 24: new Decimal(0), 25: new Decimal(0) },
    }},
    color: "#ffffff",
    type: "none",
    buyables: _pBuyables,
    clickables: {
        11: {
            unlocked() { return player.prm && (player.prm.ascended || player.prm.points.gt(0) || [1,2,3,4].some(i => getPrmLvl(i).gt(0))); },
            title() { return "进行声望"; },
            display() {
                ensurePrestigeData();
                let gain = getPrestigeGain();
                let can = canPrestige();
                let headerColor = can ? "#31aeb0" : "#7f7f7f";
                let need = Decimal.max(PRESTIGE_THRESHOLD, player.pt.lastScore);
                return `<div style="font-size:22px;font-weight:bold;color:${headerColor};margin-bottom:8px;">进行声望</div>
                        <div style="font-size:16px;margin:2px 0;">声望乘数将变为：<span style="color:${prestigeMultColor};font-weight:bold;">x${format(gain.pm)}</span></div>
                        <div style="font-size:16px;margin:2px 0;">声望指数将变为：<span style="color:${generalExponentColor};font-weight:bold;">${format(gain.pe)}</span></div>
                        <div style="font-size:13px;color:${can ? "#9fff9f" : "#ff9f9f"};margin-top:8px;">${can ? "点击进行声望" : "下一次声望需要 " + format(need) + " 分数"}</div>`;
            },
            canClick() { return canPrestige(); },
            onClick() { doPrestigeReset(); },
            style() {
                let can = canPrestige();
                return {
                    "width": "320px", "height": "130px", "min-height": "130px", "border-radius": "10px",
                    "border": "2px solid " + (can ? "#31aeb0" : "#555555"),
                    "background-color": can ? "#1b3a3b" : "#2a2a2a", "color": "#ffffff",
                    "cursor": can ? "pointer" : "not-allowed", "opacity": can ? "1" : "0.7",
                    "padding": "8px", "text-align": "center", "transition": "background-color 0.15s, border-color 0.15s",
                };
            },
        },
    },
    update(diff) {
        ensureMultiplierData();
        ensurePrestigeData();
        if (!(player.points instanceof Decimal) || player.points.isNaN() || !player.points.isFinite()) {
            player.points = new Decimal(0);
        }
        multiplierProduction(diff);
                if (!player.inf || !player.inf.challenge_broken) {
            if (!(player.et && player.et.activeChallenge)) {
                if (player.points && player.points.gt(MAX_POINTS)) {
                    player.points = new Decimal(MAX_POINTS);
                }
            }
        }
        ensureInfinityData();
        if (player.inf.upgrades.includes(11)) {
            let noCost = (typeof hasAchievement === 'function' && hasAchievement('ach', 51));
            for (let k of multiplierOrder) {
                let bid = buyableConfig[k].id;
                if (player.auto[bid]) {
                    if (inChallenge('inf', 33) && bid > 14) continue;
                    let lvl = _getBuyLvl(bid);
                    let price = getBuyablePrice(k, lvl);
                    if (player.points.gte(price)) {
                        let count = 0;
                        while (player.points.gte(price) && count < 10000) {
                            if (!noCost) player.points = player.points.sub(price);
                            lvl = lvl.add(1);
                            count++;
                            price = getBuyablePrice(k, lvl);
                        }
                        _setBuyLvl(bid, lvl);
                    }
                }
            }
        }
    },
    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        ["display-text", function() { return getMultiplierList() }],
        "buyables",
        ["clickable", 11],
                ["display-text", function() {
            let s = '<div style="margin-top: 20px; font-size: 20px;">当前各工厂每级价格倍率：</div>';
            s += '<div style="display:flex; flex-wrap:wrap; gap:10px 18px; margin-top: 10px; justify-content:center;">';
            s += multiplierOrder.map(k => {
                let c = multiplierColors[k];
                let mult = getActualBaseMult(k);
                let displayNum = Number(mult.toString()).toFixed(5);
                return `<div style="white-space:nowrap;">
                    ${multiplierNames[k]}：
                    <h2 style="color: ${c}; display: inline; margin: 0; text-shadow: 0px 0px 5px ${c};">×${displayNum}</h2>
                </div>`;
            }).join('');
            s += '</div>';
            return s;
        }],
        ["display-text", function() {
            return `<div style="margin-top: 24px; font-size: 14px; color: #aaaaaa; line-height: 1.8; text-align: center;">
                欢迎游玩乘数增量页！本提示于 26-Chri（v1.006）版本加入<br>
                长按购买项即可快速购买，自动化的出现不会很后期<br>
                对于浏览器游玩的玩家，请时不时导出存档，防止浏览记录清除导致丢档！
            </div>`;
        }]
    ],
    layerShown(){return true},
})

addLayer("pt", {
    name: "声望",
    symbol: "声望",
    position: 0,
    row: 1,
    color: "#31aeb0",
    type: "none",
    startData() { return { unlocked: true, points: new Decimal(0), pm: new Decimal(1), pe: new Decimal(0), lastScore: new Decimal(0) }},
    layerShown(){
        ensurePrestigeData();
        return player.points.gte(1e10) || player.pt.pm.gt(1) || isAscensionUnlocked();
    },
    clickables: {
        11: {
            title() { return "进行声望"; },
            display() {
                ensurePrestigeData();
                let gain = getPrestigeGain();
                let can = canPrestige();
                let headerColor = can ? "#31aeb0" : "#7f7f7f";
                let need = Decimal.max(PRESTIGE_THRESHOLD, player.pt.lastScore);
                return `<div style="font-size:22px;font-weight:bold;color:${headerColor};margin-bottom:8px;">进行声望</div>
                        <div style="font-size:16px;margin:2px 0;">声望乘数将变为：<span style="color:${prestigeMultColor};font-weight:bold;">x${format(gain.pm)}</span></div>
                        <div style="font-size:16px;margin:2px 0;">声望指数将变为：<span style="color:${generalExponentColor};font-weight:bold;">${format(gain.pe)}</span></div>
                        <div style="font-size:13px;color:${can ? "#9fff9f" : "#ff9f9f"};margin-top:8px;">${can ? "点击进行声望" : "下一次声望需要 " + format(need) + " 分数"}</div>`;
            },
            canClick() { return canPrestige(); },
            onClick() { doPrestigeReset(); },
            style() {
                let can = canPrestige();
                return {
                    "width": "320px", "height": "130px", "min-height": "130px", "border-radius": "10px",
                    "border": "2px solid " + (can ? "#31aeb0" : "#555555"),
                    "background-color": can ? "#1b3a3b" : "#2a2a2a", "color": "#ffffff",
                    "cursor": can ? "pointer" : "not-allowed", "opacity": can ? "1" : "0.7",
                    "padding": "8px", "text-align": "center", "transition": "background-color 0.15s, border-color 0.15s",
                };
            },
        },
    },
    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        ["display-text", function() {
            ensurePrestigeData();
            let exp = new Decimal(1).add(player.pt.pe);
            return `<div style="font-size:22px;color:#31aeb0;font-weight:bold;margin-bottom:8px;">声望</div>
                    <div style="font-size:18px; margin-top: 5px;">声望乘数 pm：<h2 style="color: ${prestigeMultColor}; display: inline; margin: 0; text-shadow: 0px 0px 5px ${prestigeMultColor};">x${format(player.pt.pm)}</h2></div>
                    <div style="font-size:18px; margin-top: 5px;">声望指数 pe：<h2 style="color: ${generalExponentColor}; display: inline; margin: 0; text-shadow: 0px 0px 5px ${generalExponentColor};">${format(player.pt.pe)}</h2></div>
                    <div style="font-size:16px;color:#aaaaaa; margin-top: 5px;">普通指数 = 1 + pe = ${format(exp)}</div>
                    <div style="font-size:14px;color:#888888;">上次声望分数：${format(player.pt.lastScore)}</div>
                    <div style="font-size:14px;color:#888888;">声望门槛：${format(PRESTIGE_THRESHOLD)}</div>
                    <div style="margin-top:12px;"></div>`;
        }],
        ["clickable", 11],
    ],
})

var _prmBuyables = { rows: 1, cols: 4 };
var prmInfo = {
    1: { name: "效率提升", desc: "提升十种颜色乘数的基础效率" },
    2: { name: "速度增长", desc: "提升十种颜色乘数获取速度" },
    3: { name: "分数激增", desc: "每级使分数获取提升" },
    4: { name: "晋升力量", desc: "加成前三项晋升效果" },
};

function getPrmEffectDisplay(id) {
    if (id === 1) return `基础效率 x${format(getPrm1Effect())}`;
    if (id === 2) return `获取速度 x${format(getPrm2Effect())}`;
    if (id === 3) return `分数获取 x${format(getPrm3Effect())}`;
    if (id === 4) return `前三项加成 x${format(getPrm4Effect())}`;
}

for (let i = 1; i <= 4; i++) {
    let pid = i;
    _prmBuyables[pid] = {
        title: prmInfo[pid].name,
        cost(x) { return getPrmPrice(x); },
        display() {
            ensureAscensionData();
            let lvl = getPrmLvl(pid);
            let price = getPrmPrice(lvl);
            return `<div style="font-size:12px;color:#aaa;">${prmInfo[pid].desc}</div>
                <div>等级：${formatWhole(lvl)}</div>
                <div>效果：${getPrmEffectDisplay(pid)}</div>
                <div>价格：${format(price)} 晋升经验</div>`;
        },
        canAfford() {
            if (inChallenge('inf', 11) && (pid === 2 || pid === 4)) return false;
            if (inChallenge('inf', 32)) return false;
            ensureAscensionData();
            let lvl = getPrmLvl(pid);
            let price = getPrmPrice(lvl);
            return player.prm && player.prm.points.gte(price);
        },
        buy() {
            if (inChallenge('inf', 11) && (pid === 2 || pid === 4)) return;
            if (inChallenge('inf', 32)) return;
            ensureAscensionData();
            let lvl = getPrmLvl(pid);
            let price = getPrmPrice(lvl);
            if (!player.prm || !player.prm.points.gte(price)) return;
            player.prm.points = player.prm.points.sub(price);
            player.prm.buyables[pid] = lvl.add(1);
        },
    };
}

addLayer("prm", {
    name: "晋升",
    symbol: "晋升",
    symbolI18N: "Ascension",
    position: 0,
    row: 2,
    color: "#4bdc13",
    type: "none",
    resource: "晋升经验",
    startData() { return { unlocked: true, points: new Decimal(0), buyables: { 1: new Decimal(0), 2: new Decimal(0), 3: new Decimal(0), 4: new Decimal(0) } }},
    layerShown(){
        ensureAscensionData();
        return isAscensionUnlocked();
    },
    clickables: {
        11: {
            title() { return "进行晋升"; },
            display() {
                ensureAscensionData();
                let can = canAscend();
                let headerColor = can ? "#4bdc13" : "#7f7f7f";
                return `<div style="font-size:22px;font-weight:bold;color:${headerColor};margin-bottom:8px;">进行晋升</div>
                        <div style="font-size:14px;margin:2px 0;color:#aaa;">重置声望与分数</div>
                        <div style="font-size:13px;color:${can ? "#9fff9f" : "#ff9f9f"};margin-top:8px;">${can ? "点击进行晋升" : "需要 max(pm, 待获取pm) 达到 1000"}</div>`;
            },
            canClick() { return canAscend(); },
            onClick() { doAscend(); },
            style() {
                let can = canAscend();
                return {
                    "width": "320px", "height": "130px", "min-height": "130px", "border-radius": "10px",
                    "border": "2px solid " + (can ? "#4bdc13" : "#555555"),
                    "background-color": can ? "#1b3a1b" : "#2a2a2a", "color": "#ffffff",
                    "cursor": can ? "pointer" : "not-allowed", "opacity": can ? "1" : "0.7",
                    "padding": "8px", "text-align": "center", "transition": "background-color 0.15s, border-color 0.15s",
                };
            },
        },
    },
    buyables: _prmBuyables,
    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        "main-display",
        ["clickable", 11],
        ["row", [["buyable", 1], ["buyable", 2], ["buyable", 3], ["buyable", 4]]],
        ["display-text", function() {
            ensureAscensionData();
            let gain = getAscensionExpGain();
            let can = canAscend();
            return `<div style="font-size:24px;margin-top:20px;color:${can ? "#4bdc13" : "#7f7f7f"};font-weight:bold;">+${format(gain)} 晋升经验</div>`;
        }]
    ],
})

var _infBuyables = {};
var genIds = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25];
var genPrices = {
    11: { base: 1, grow: 1 }, 12: { base: 2, grow: 2 }, 13: { base: 5, grow: 3 },
    14: { base: 8, grow: 4 }, 15: { base: 13, grow: 6 }, 21: { base: 20, grow: 8 },
    22: { base: 30, grow: 10 }, 23: { base: 45, grow: 15 }, 24: { base: 60, grow: 20 }, 25: { base: 75, grow: 25 }
};

function getInfBuyablePrice(pid, lvl) {
    let p = genPrices[pid];
    return new Decimal(10).pow(p.base).mul(new Decimal(10).pow(p.grow).pow(lvl));
}

for (let i = 0; i < 10; i++) {
    let pid = genIds[i];
    let genIndex = i + 1;
    
    _infBuyables[pid] = {
        title: "生成器 g" + genIndex,
        cost(x) { return getInfBuyablePrice(pid, x); },
        display() {
            ensureInfinityData();
            let lvl = sanitizeDec(player.inf.generators[pid], 0);
            let amount = sanitizeDec(player.inf.gens[pid], 0);
            let price = getInfBuyablePrice(pid, lvl);
            
            let effStr = "";
            if (lvl.gt(0)) {
                let eff = amount.mul(new Decimal(2).pow(lvl.sub(1)));
                if (genIndex === 1) {
                    if (hasAchievement('ach', 51)) eff = eff.mul(1.2);
                    if (hasAchievement('ach', 57)) eff = eff.mul(1.2);
                    if (player.inf.upgrades.includes(23)) eff = eff.mul(5);
                    if (player.inf.upgrades.includes(24)) eff = eff.mul(getEffectiveGP().add(10).log10());
                    if (player.inf.upgrades.includes(32)) eff = eff.mul(new Decimal(1.5).mul(sanitizeDec(player.inf.points, 0).add(10).log10()));
                    if (player.inf.upgrades.includes(42)) {
                        let challCount = getChallengesCompleted();
                        eff = eff.mul(Decimal.pow(32, 0.1 + challCount / 10));
                    }
                    if (player.inf.upgrades.includes(54)) eff = eff.mul(10);
                    if (player.inf.upgrades.includes(63)) {
                        let g3Count = sanitizeDec(player.inf.generators[13], 0);
                        let u63Eff;
                        if (g3Count.lte(0)) u63Eff = new Decimal(1);
                        else if (g3Count.lte("1e10")) u63Eff = g3Count.pow(2).max(1);
                        else u63Eff = new Decimal("1e20").mul(g3Count.sub("1e10"));
                        eff = eff.mul(u63Eff);
                    }
                } else if (genIndex === 2) {
                    if (player.inf.upgrades.includes(25)) eff = eff.mul(3);
                    if (player.inf.upgrades.includes(33)) eff = eff.mul(new Decimal(1.2).mul(sanitizeDec(player.inf.points, 0).add(10).log10()));
                    if (player.inf.upgrades.includes(34)) eff = eff.mul(new Decimal(1).add(sanitizeDec(player.inf.infinity, 0).pow(0.5)));
                    if (player.inf.upgrades.includes(42)) {
                        let challCount = getChallengesCompleted();
                        eff = eff.mul(Decimal.pow(22.5, 0.1 + challCount / 10));
                    }
                } else if (genIndex === 3) {
                    if (player.inf.upgrades.includes(51)) {
                        let inf = sanitizeDec(player.inf.infinity, 0);
                        eff = eff.mul(new Decimal(1.05).mul(inf.add(1).log10()));
                    }
                    if (player.inf.upgrades.includes(62)) {
                        let g2Count = sanitizeDec(player.inf.generators[12], 0);
                        eff = eff.mul(g2Count.max(1));
                    }
                } else if (genIndex === 4) {
                    if (player.inf.upgrades.includes(81)) {
                        let g3Count = sanitizeDec(player.inf.generators[13], 0);
                        eff = eff.mul(new Decimal(1.1).mul(g3Count.add(1)));
                    }
                } else if (genIndex === 10) {
                    if (typeof hasAchievement === 'function' && hasAchievement('ach', 94)) {
                        eff = eff.mul(1.3);
                    }
                }
                if (player.inf.upgrades.includes(11) && new Decimal(genIndex - 1).lte(getStardustBuyableLvl(41))) {
                    eff = eff.mul(sanitizeDec(player.inf.infinity, 0).max(1));
                }
                if (typeof hasAchievement === 'function' && hasAchievement('ach', 76)) eff = eff.mul(2);
                if (typeof hasAchievement === 'function' && hasAchievement('ach', 82)) {
                    eff = eff.mul(new Decimal(1.02).pow(getAchievementsCompleted()));
                }
                if (inChallenge('inf', 31)) eff = eff.mul(1.2);
                if (hasChallenge('inf', 23)) eff = eff.mul(2);
                eff = sanitizeDec(eff, 0);
                if (genIndex === 1 && typeof getEternityGPBonus === 'function') {
                    eff = sanitizeDec(eff.mul(getEternityGPBonus(getCurrentEtr())), 0);
                }
                effStr = `<div>每秒产出：<h2 style="color: #00ff00; display: inline; margin: 0; text-shadow: 0px 0px 5px #00ff00;">${format(eff)}</h2> ${genIndex === 1 ? 'GP' : 'g' + (genIndex-1)}</div>`;
            }

            return `<div>等级：${formatWhole(lvl)}</div>
                <div>拥有数量：${formatWhole(amount)}</div>
                ${effStr}
                <div>价格：${format(price)} 无限点数</div>`;
        },
        canAfford() {
            ensureInfinityData();
            let lvl = sanitizeDec(player.inf.generators[pid], 0);
            let price = getInfBuyablePrice(pid, lvl);
            return player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
        },
                buy() {
            ensureInfinityData();
            let lvl = sanitizeDec(player.inf.generators[pid], 0);
            let price = getInfBuyablePrice(pid, lvl);
            if (!player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
            if (!player.inf.points.gte(price)) return;
            
            let maxBuy = (typeof hasMilestone === 'function' && hasMilestone('et', 12));
            let maxCount = maxBuy ? 10000 : 1;
            let count = 0;
            
            while (player.inf.points.gte(price) && count < maxCount) {
                player.inf.points = player.inf.points.sub(price);
                lvl = lvl.add(1);
                count++;
                price = getInfBuyablePrice(pid, lvl);
            }
            
            player.inf.generators[pid] = lvl;
            let curGens = sanitizeDec(player.inf.gens[pid], 0);
            player.inf.gens[pid] = curGens.add(count);
        },
    };
}

_infBuyables[31] = {
    title: "购买星星",
    cost(x) { return getStarPrice(player.inf.stars || new Decimal(0)); },
    display() {
        ensureInfinityData();
        let stars = sanitizeDec(player.inf.stars, 0);
        let price = getStarPrice(stars);
        return `<div>当前星星数：<h2 style="color: #ffd700; display: inline; margin: 0; text-shadow: 0px 0px 5px #ffd700;">${formatWhole(stars)}</h2></div>
            <div>下一颗价格：${format(price)} 无限点数</div>`;
    },
    canAfford() {
        ensureInfinityData();
        let price = getStarPrice(sanitizeDec(player.inf.stars, 0));
        return player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
    },
    buy() {
        ensureInfinityData();
        let stars = sanitizeDec(player.inf.stars, 0);
        let price = getStarPrice(stars);
        if (!player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
        if (!player.inf.points.gte(price)) return;
        player.inf.points = player.inf.points.sub(price);
        player.inf.stars = stars.add(1);
    },
};

_infBuyables[32] = {
    title: "星星基础",
    cost(x) { return new Decimal(10).pow(new Decimal(36).add(new Decimal(12).mul(x))); },
    display() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(32);
        let price = new Decimal(10).pow(new Decimal(36).add(new Decimal(12).mul(lvl)));
        return `<div>等级：${formatWhole(lvl)}</div>
            <div>星星基础：${format(getStarBase())}</div>
            <div>价格：${format(price)} 无限点数</div>`;
    },
    canAfford() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(32);
        let price = new Decimal(10).pow(new Decimal(36).add(new Decimal(12).mul(lvl)));
        return player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
    },
    buy() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(32);
        let price = new Decimal(10).pow(new Decimal(36).add(new Decimal(12).mul(lvl)));
        if (!player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
        if (!player.inf.points.gte(price)) return;
        player.inf.points = player.inf.points.sub(price);
        player.inf.buyables[32] = lvl.add(1);
    },
};

_infBuyables[33] = {
    title: "星星指数",
    cost(x) { return new Decimal(10).pow(new Decimal(39).add(new Decimal(21).mul(x))); },
    display() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(33);
        let price = new Decimal(10).pow(new Decimal(39).add(new Decimal(21).mul(lvl)));
        return `<div>等级：${formatWhole(lvl)}</div>
            <div>星星指数：${format(getStarExponent())}</div>
            <div>价格：${format(price)} 无限点数</div>`;
    },
    canAfford() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(33);
        let price = new Decimal(10).pow(new Decimal(39).add(new Decimal(21).mul(lvl)));
        return player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
    },
    buy() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(33);
        let price = new Decimal(10).pow(new Decimal(39).add(new Decimal(21).mul(lvl)));
        if (!player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
        if (!player.inf.points.gte(price)) return;
        player.inf.points = player.inf.points.sub(price);
        player.inf.buyables[33] = lvl.add(1);
    },
};

_infBuyables[41] = {
    title: "无限升级扩展",
    cost(x) { return new Decimal(10).pow(new Decimal(6).add(new Decimal(6).mul(x))); },
    display() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(41);
        let price = new Decimal(10).pow(new Decimal(6).add(new Decimal(6).mul(lvl)));
        let maxStr = lvl.gte(9) ? '<div style="color:#f1c40f;">已达到上限</div>' : '';
        
        let genDesc = "u11效果生效于g1";
        if (lvl.gt(0)) {
            genDesc += `-g${formatWhole(lvl.add(1))}`;
        }

        return `<div>等级：${formatWhole(lvl)} / 9</div>
            <div>${genDesc}</div>
            <div>价格：${format(price)} 星尘</div>
            ${maxStr}`;
    },
    canAfford() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(41);
        if (lvl.gte(9)) return false;
        let price = new Decimal(10).pow(new Decimal(6).add(new Decimal(6).mul(lvl)));
        return player.inf.stardust && !player.inf.stardust.isNaN() && player.inf.stardust.isFinite() && player.inf.stardust.gte(price);
    },
    buy() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(41);
        if (lvl.gte(9)) return;
        let price = new Decimal(10).pow(new Decimal(6).add(new Decimal(6).mul(lvl)));
        if (!player.inf.stardust || player.inf.stardust.isNaN() || !player.inf.stardust.isFinite()) return;
        if (!player.inf.stardust.gte(price)) return;
        player.inf.stardust = player.inf.stardust.sub(price);
        player.inf.buyables[41] = lvl.add(1);
    },
};

_infBuyables[42] = {
    title: "无限加成",
    cost(x) { return new Decimal(10).pow(new Decimal(9).add(new Decimal(3).mul(x))); },
    display() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(42);
        let price = new Decimal(10).pow(new Decimal(9).add(new Decimal(3).mul(lvl)));
        return `<div>等级：${formatWhole(lvl)}</div>
            <div>无限获取加成：×${format(lvl.add(1))}</div>
            <div>价格：${format(price)} 星尘</div>`;
    },
    canAfford() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(42);
        let price = new Decimal(10).pow(new Decimal(9).add(new Decimal(3).mul(lvl)));
        return player.inf.stardust && !player.inf.stardust.isNaN() && player.inf.stardust.isFinite() && player.inf.stardust.gte(price);
    },
    buy() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(42);
        let price = new Decimal(10).pow(new Decimal(9).add(new Decimal(3).mul(lvl)));
        if (!player.inf.stardust || player.inf.stardust.isNaN() || !player.inf.stardust.isFinite()) return;
        if (!player.inf.stardust.gte(price)) return;
        player.inf.stardust = player.inf.stardust.sub(price);
        player.inf.buyables[42] = lvl.add(1);
    },
};

_infBuyables[51] = {
    title: "指数盒提升",
    cost(x) { return new Decimal(10).pow(new Decimal(12).add(new Decimal(6).mul(x))); },
    display() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(51);
        let price = new Decimal(10).pow(new Decimal(12).add(new Decimal(6).mul(lvl)));
        let maxStr = lvl.gte(49) ? '<div style="color:#f1c40f;">已达到上限</div>' : '';
        return `<div>等级：${formatWhole(lvl)} / 49</div>
            <div>u12 效果 +${format(new Decimal(0.01).mul(lvl))}</div>
            <div>价格：${format(price)} 星尘</div>
            ${maxStr}`;
    },
    canAfford() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(51);
        if (lvl.gte(49)) return false;
        let price = new Decimal(10).pow(new Decimal(12).add(new Decimal(6).mul(lvl)));
        return player.inf.stardust && !player.inf.stardust.isNaN() && player.inf.stardust.isFinite() && player.inf.stardust.gte(price);
    },
    buy() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(51);
        if (lvl.gte(49)) return;
        let price = new Decimal(10).pow(new Decimal(12).add(new Decimal(6).mul(lvl)));
        if (!player.inf.stardust || player.inf.stardust.isNaN() || !player.inf.stardust.isFinite()) return;
        if (!player.inf.stardust.gte(price)) return;
        player.inf.stardust = player.inf.stardust.sub(price);
        player.inf.buyables[51] = lvl.add(1);
    },
};

_infBuyables[52] = {
    title: "被动加速",
    cost(x) { return new Decimal(10).pow(new Decimal(18).add(new Decimal(6).mul(x))); },
    display() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(52);
        let price = new Decimal(10).pow(new Decimal(18).add(new Decimal(6).mul(lvl)));
        let maxStr = lvl.gte(99) ? '<div style="color:#f1c40f;">已达到上限</div>' : '';
        return `<div>等级：${formatWhole(lvl)} / 99</div>
            <div>u65 效果 +${format(new Decimal(0.01).mul(lvl))}</div>
            <div>价格：${format(price)} 星尘</div>
            ${maxStr}`;
    },
    canAfford() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(52);
        if (lvl.gte(99)) return false;
        let price = new Decimal(10).pow(new Decimal(18).add(new Decimal(6).mul(lvl)));
        return player.inf.stardust && !player.inf.stardust.isNaN() && player.inf.stardust.isFinite() && player.inf.stardust.gte(price);
    },
    buy() {
        ensureInfinityData();
        let lvl = getStardustBuyableLvl(52);
        if (lvl.gte(99)) return;
        let price = new Decimal(10).pow(new Decimal(18).add(new Decimal(6).mul(lvl)));
        if (!player.inf.stardust || player.inf.stardust.isNaN() || !player.inf.stardust.isFinite()) return;
        if (!player.inf.stardust.gte(price)) return;
        player.inf.stardust = player.inf.stardust.sub(price);
        player.inf.buyables[52] = lvl.add(1);
    },
};

addLayer("inf", {
    name: "无限",
    symbol: "无限",
    position: 0,
    row: 3,
    color: "#ff66dd",
    type: "none",
    resource: "无限点数",
    startData() { return { 
        unlocked: true, points: new Decimal(0), infinity: new Decimal(0),
        gp: new Decimal(0), ge: new Decimal(0.666), stars: new Decimal(0), stardust: new Decimal(0),
        upgrades: [],
        challenge_broken: false,
        lastActiveChallenge: null,
        lastIPGain: new Decimal(0),
        buyables: {},
        generators: { 11: new Decimal(0), 12: new Decimal(0), 13: new Decimal(0), 14: new Decimal(0), 15: new Decimal(0), 21: new Decimal(0), 22: new Decimal(0), 23: new Decimal(0), 24: new Decimal(0), 25: new Decimal(0) },
        gens: { 11: new Decimal(0), 12: new Decimal(0), 13: new Decimal(0), 14: new Decimal(0), 15: new Decimal(0), 21: new Decimal(0), 22: new Decimal(0), 23: new Decimal(0), 24: new Decimal(0), 25: new Decimal(0) }
    }},
    layerShown(){ return hasAchievement('ach', 47) || hasMilestone('et', 1); },
    update(diff) {
        ensureInfinityData();
        let curChallenge = player.inf.activeChallenge || null;
        let lastChallenge = player.inf.lastActiveChallenge || null;
        if (lastChallenge !== curChallenge) {
            player.inf.lastActiveChallenge = curChallenge;
            hardResetAll();
        }
        let currentGens = {};
        for (let bid of genIds) currentGens[bid] = sanitizeDec(player.inf.gens[bid], 0);

        let sdGain = sanitizeDec(getStardustGain().mul(diff), 0);
        if (sdGain.gt(0)) {
            player.inf.stardust = sanitizeDec(player.inf.stardust, 0).add(sdGain);
        }

        let ach82Mult = new Decimal(1);
        if (typeof hasAchievement === 'function' && hasAchievement('ach', 82)) {
            ach82Mult = new Decimal(1.02).pow(getAchievementsCompleted());
        }

        for (let i = 0; i < 10; i++) {
            let bid = genIds[i];
            let lvl = sanitizeDec(player.inf.generators[bid], 0);
            if (lvl.lte(0)) continue;
            let eff = currentGens[bid].mul(new Decimal(2).pow(lvl.sub(1)));
            if (i === 0) {
                if (hasAchievement('ach', 51)) eff = eff.mul(1.2);
                if (hasAchievement('ach', 57)) eff = eff.mul(1.2);
                if (player.inf.upgrades.includes(23)) eff = eff.mul(5);
                if (player.inf.upgrades.includes(24)) eff = eff.mul(getEffectiveGP().add(10).log10());
                if (player.inf.upgrades.includes(32)) eff = eff.mul(new Decimal(1.5).mul(sanitizeDec(player.inf.points, 0).add(10).log10()));
                if (player.inf.upgrades.includes(42)) {
                    let challCount = getChallengesCompleted();
                    eff = eff.mul(Decimal.pow(32, 0.1 + challCount / 10));
                }
                if (player.inf.upgrades.includes(54)) eff = eff.mul(10);
                if (player.inf.upgrades.includes(63)) {
                    let g3Count = sanitizeDec(player.inf.generators[13], 0);
                    let u63Eff;
                    if (g3Count.lte(0)) u63Eff = new Decimal(1);
                    else if (g3Count.lte("1e10")) u63Eff = g3Count.pow(2).max(1);
                    else u63Eff = new Decimal("1e20").mul(g3Count.sub("1e10"));
                    eff = eff.mul(u63Eff);
                }
            } else if (i === 1) {
                if (player.inf.upgrades.includes(25)) eff = eff.mul(3);
                if (player.inf.upgrades.includes(33)) eff = eff.mul(new Decimal(1.2).mul(sanitizeDec(player.inf.points, 0).add(10).log10()));
                if (player.inf.upgrades.includes(34)) eff = eff.mul(new Decimal(1).add(sanitizeDec(player.inf.infinity, 0).pow(0.5)));
                if (player.inf.upgrades.includes(42)) {
                    let challCount = getChallengesCompleted();
                    eff = eff.mul(Decimal.pow(22.5, 0.1 + challCount / 10));
                }
            } else if (i === 2) {
                if (player.inf.upgrades.includes(51)) {
                    let inf = sanitizeDec(player.inf.infinity, 0);
                    eff = eff.mul(new Decimal(1.05).mul(inf.add(1).log10()));
                }
                if (player.inf.upgrades.includes(62)) {
                    let g2Count = sanitizeDec(player.inf.generators[12], 0);
                    eff = eff.mul(g2Count.max(1));
                }
            } else if (i === 3) {
                if (player.inf.upgrades.includes(81)) {
                    let g3Count = sanitizeDec(player.inf.generators[13], 0);
                    eff = eff.mul(new Decimal(1.1).mul(g3Count.add(1)));
                }
            } else if (i === 9) {
                if (typeof hasAchievement === 'function' && hasAchievement('ach', 94)) {
                    eff = eff.mul(1.3);
                }
            }
            if (player.inf.upgrades.includes(11) && new Decimal(i).lte(getStardustBuyableLvl(41))) {
                eff = eff.mul(sanitizeDec(player.inf.infinity, 0).max(1));
            }
            if (typeof hasAchievement === 'function' && hasAchievement('ach', 76)) eff = eff.mul(2);
            if (ach82Mult.gt(1)) eff = eff.mul(ach82Mult);
            if (inChallenge('inf', 31)) eff = eff.mul(1.2);
            if (hasChallenge('inf', 23)) eff = eff.mul(2);
            eff = sanitizeDec(eff, 0);
            let gain = sanitizeDec(eff.mul(diff), 0);
            if (gain.lte(0)) continue;
            let sdEff = getStardustEffect();
            let progEff = getProgEffect();
            gain = sanitizeDec(gain.mul(sdEff).mul(progEff), 0);
            if (i === 0) {
                if (typeof getEternityGPBonus === 'function') {
                    gain = gain.mul(getEternityGPBonus(getCurrentEtr()));
                }
                player.inf.gp = sanitizeDec(player.inf.gp, 0).add(gain);
                if (player.inf.gp.gt("1e1000000000")) player.inf.gp = new Decimal("1e1000000000");
            } else {
                let prevBid = genIds[i - 1];
                player.inf.gens[prevBid] = sanitizeDec(player.inf.gens[prevBid], 0).add(gain);
            }
        }

        if (player.inf.upgrades.includes(65)) {
            let lvl52 = getStardustBuyableLvl(52);
            let rate = new Decimal(0.01).add(new Decimal(0.01).mul(lvl52));
            let passive = sanitizeDec(getInfinityGain().mul(rate).mul(diff), 0);
            if (passive.gt(0)) {
                player.inf.infinity = sanitizeDec(player.inf.infinity, 0).add(passive);
            }
        }
    },
    upgrades: {
        rows: 10,
        cols: 5,
        11: {
            title: "无限生成与自动化",
            description: "无限次数加成g1效率和分数获取<br>可以自动最大购买十种颜色乘数工厂",
            cost: new Decimal(1),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => true,
            effect() {
                let inf = player.inf.infinity || new Decimal(1);
                return inf.max(1);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        12: {
            title: "指数盒",
            description: "通用指数+0.01",
            cost: new Decimal(1),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 11),
            effect() { return new Decimal(0.01); },
            effectDisplay() { return hasUpgrade('inf', 12) ? "+0.01" : "+0.00"; }
        },
        13: {
            title: "快速生产",
            description: "所有颜色乘数工厂效率*1.1",
            cost: new Decimal(1),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 12),
            effect() { return new Decimal(1.1); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        14: {
            title: "更快生产",
            description: "所有颜色乘数工厂效率*1.2",
            cost: new Decimal(2),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 13),
            effect() { return new Decimal(1.2); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        15: {
            title: "声望声望",
            description: "pm获取基础+0.14",
            cost: new Decimal(3),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 14),
            effect() { return new Decimal(2.70); },
            effectDisplay() { return hasUpgrade('inf', 15) ? "+0.14" : "+0.00"; }
        },
        21: {
            title: "自动转生",
            description: "解锁自动转生",
            cost: new Decimal(3),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 15),
        },
        22: {
            title: "挑战！",
            description: "解锁无限挑战",
            cost: new Decimal(5),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 21),
        },
        23: {
            title: "生成器与常数",
            description: "g1效率*5",
            cost: new Decimal(16),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 22),
            effect() { return new Decimal(5); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        24: {
            title: "生成器与能量",
            description: "g1效率随着当前gp提升",
            cost: new Decimal(32),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 23),
            effect() { return getEffectiveGP().add(10).log10(); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        25: {
            title: "生产器与常数II",
            description: "g2效率*3",
            cost: new Decimal(128),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 24),
            effect() { return new Decimal(3); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        31: {
            title: "自动运转",
            description: "解锁自动晋升",
            cost: new Decimal(256),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 25),
        },
        32: {
            title: "弱生成器",
            description: "IP加成g1",
            cost: new Decimal(300),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 31),
            effect() { return new Decimal(1.5).mul(player.inf.points.add(10).log10()); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        33: {
            title: "中等生成器",
            description: "IP加成g2",
            cost: new Decimal(400),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 32),
            effect() { return new Decimal(1.2).mul(player.inf.points.add(10).log10()); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        34: {
            title: "第一，但更强",
            description: "无限加成g2",
            cost: new Decimal(512),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 33),
            effect() { return new Decimal(1).add(player.inf.infinity.pow(0.5)); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        35: {
            title: "效率V",
            description: "生成器指数（ge）+0.08",
            cost: new Decimal(1024),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 34),
            effect() { return new Decimal(0.08); },
            effectDisplay() { return `+${format(this.effect())}`; }
        },
        41: {
            title: "挑战加成无限点",
            description: "已完成挑战数加成ip获取",
            cost: new Decimal(2048),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 35),
            effect() {
                let challCount = getChallengesCompleted();
                return Decimal.pow(3, 0.1 + challCount / 10);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        42: {
            title: "挑战加成生成器",
            description: "已完成挑战数加成g1、g2",
            cost: new Decimal(2048),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 41),
            effect() {
                let challCount = getChallengesCompleted();
                return Decimal.pow(32, 0.1 + challCount / 10);
            },
            effectDisplay() { return `g1: ×${format(this.effect())}`; }
        },
        43: {
            title: "无限到IP",
            description: "无限加成IP获取",
            cost: new Decimal(5000),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 42),
            effect() { return new Decimal(1).add(player.inf.infinity.pow(0.1)); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        44: {
            title: "强化晋升",
            description: "已完成挑战数加成晋升4效果",
            cost: new Decimal(5120),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 43),
            effect() {
                let challCount = getChallengesCompleted();
                return Decimal.pow(5, 0.1 + challCount / 10);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        45: {
            title: "挑战到晋升经验",
            description: "基于已完成挑战数加成晋升经验获取（指数形式）",
            cost: new Decimal(12345),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 44),
            effect() {
                let challCount = getChallengesCompleted();
                return Decimal.pow(1.5, 0.1 + challCount / 10);
            },
            effectDisplay() { return `^${format(this.effect())}`; }
        },
        51: {
            title: "轮到第三个了",
            description: "无限次数加成 g3 效率",
            cost: new Decimal(10000),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 44),
            effect() {
                let inf = (player.inf && player.inf.infinity) || new Decimal(0);
                return new Decimal(1.05).mul(inf.add(1).log10());
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        52: {
            title: "我需要更多IP",
            description: "IP 获取随分数提升",
            cost: new Decimal(12221),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 51),
            effect() {
                let p = (player.points || new Decimal(1));
                if (p.lt(1)) p = new Decimal(1);
                return p.log10().add(10).pow(0.2221);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        53: {
            title: "无限bonus！",
            description: "无限获取基于分数提升",
            cost: new Decimal(114514),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 52),
            effect() {
                let p = (player.points || new Decimal(1));
                if (p.lt(10)) return new Decimal(1);
                let lgs = p.log10();
                if (lgs.lt(10)) return new Decimal(1);
                return lgs.log10().pow(0.9);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        54: {
            title: "生成器与常数III",
            description: "g1 效果 ×10",
            cost: new Decimal(229028),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 53),
            effect() { return new Decimal(10); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        55: {
            title: "经验爆炸",
            description: "晋升经验获取 ^1.2",
            cost: new Decimal(685000),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 54),
            effect() { return new Decimal(1.2); },
            effectDisplay() { return `^${format(this.effect())}`; }
        },
        61: {
            title: "晋升大增",
            description: "晋升3效果基础 +0.2",
            cost: new Decimal(750000),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 55),
            effect() { return new Decimal(0.2); },
            effectDisplay() { return `+${format(this.effect())}`; }
        },
        62: {
            title: "二带三",
            description: "已购买的 g2 加成 g3",
            cost: new Decimal(888888),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 61),
            effect() {
                let g2Count = (player.inf && player.inf.generators && player.inf.generators[12]) || new Decimal(0);
                return g2Count.max(1);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        63: {
            title: "三带一",
            description: "已购买的 g3 加成 g1",
            cost: new Decimal(999999),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 62),
            effect() {
                let g3Count = (player.inf && player.inf.generators && player.inf.generators[13]) || new Decimal(0);
                if (g3Count.lte(0)) return new Decimal(1);
                if (g3Count.lte("1e10")) return g3Count.pow(2).max(1);
                return new Decimal("1e20").mul(g3Count.sub("1e10"));
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        64: {
            title: "盒中盒",
            description: "通用指数整体 ×1.1",
            cost: new Decimal(1.2e6),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 63),
            effect() { return new Decimal(1.1); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        65: {
            title: "被动无限",
            description: "每秒自动获取重置时可获取的无限的 1%（不重置任何东西）",
            cost: new Decimal(3e6),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 64),
        },
        71: {
            title: "pm的崛起",
            description: "无限加成 pm 软上限后的指数",
            cost: new Decimal(3333333),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 65),
            effect() {
                let inf = (player.inf && player.inf.infinity) || new Decimal(0);
                return inf.add(10).log10();
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        72: {
            title: "pe二次增益",
            description: "pe 再次提升 pm 获取",
            cost: new Decimal(4567890),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 71),
            effect() {
                ensurePrestigeData();
                let pe = new Decimal(player.pt.pe);
                if (pe.lt(1.5)) return new Decimal(1);
                if (pe.lt(3)) return pe.div(1.5);
                return new Decimal(2).mul(pe.sub(2).pow(0.3));
            },
            effectDisplay() { return `^${format(this.effect())}`; }
        },
        73: {
            title: "指数盒^3",
            description: "通用指数整体再次 ×1.1",
            cost: new Decimal(5555555),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 72),
            effect() { return new Decimal(1.1); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        74: {
            title: "经验也要膨胀",
            description: "分数超过 e3080 后以指数形式加成晋升经验获取",
            cost: new Decimal(6666666),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 73),
            effect() {
                if (!player.points || player.points.lte("1e3080")) return new Decimal(1);
                let lgs = player.points.log10();
                if (lgs.lte(6160)) {
                    return lgs.div(3080);
                }
                return new Decimal(2).add(lgs.div(6160).sub(1).pow(0.2221));
            },
            effectDisplay() { return `^${format(this.effect())}`; }
        },
        75: {
            title: "经验膨胀分数",
            description: "晋升经验加成分数获取",
            cost: new Decimal(8888888),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 74),
            effect() {
                let xp = (player.prm && player.prm.points) || new Decimal(0);
                if (xp.lte(1)) return new Decimal(1);
                let xpExp;
                if (xp.lte("1.8e308")) {
                    xpExp = new Decimal(0.7);
                } else {
                    let prm4 = getPrm4Effect();
                    xpExp = new Decimal(0.7).add(new Decimal(0.1).mul(prm4.add(1).log10()));
                    if (xpExp.gt(5)) xpExp = new Decimal(5);
                }
                return xp.pow(xpExp);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        81: {
            title: "三带四",
            description: "已购买的 g3 加成 g4",
            cost: new Decimal(1e11),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 75),
            effect() {
                let g3Count = (player.inf && player.inf.generators && player.inf.generators[13]) || new Decimal(0);
                return new Decimal(1.1).mul(g3Count.add(1));
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        82: {
            title: "差一点就到1",
            description: "生成器指数 +0.15",
            cost: new Decimal(1e12),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 81),
            effect() { return new Decimal(0.15); },
            effectDisplay() { return `+${format(this.effect())}`; }
        },
        83: {
            title: "挑战效率",
            description: "所有颜色工厂效率 ×4",
            cost: new Decimal(2e12),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 82),
            effect() { return new Decimal(4); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        84: {
            title: "通胀时代",
            description: "生成器倍率加成晋升3基础",
            cost: new Decimal(2e13),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 83),
            effect() {
                let gp = (player.inf && player.inf.gp) || new Decimal(0);
                let ge = getEffectiveGE();
                let gpMult = getGPMult(gp, ge);
                let u84mult = new Decimal(1);
                if (gpMult.gt(0)) {
                    u84mult = gpMult.log10().add(1).log10().add(1).pow(1/3);
                }
                return u84mult.max(1);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        85: {
            title: "动态指数",
            description: "gp 加成生成器指数",
            cost: new Decimal("1e30"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 84),
            effect() {
                let gp = getEffectiveGP();
                let gpSafe = gp.max(1);
                let bonus = gpSafe.log10().add(1).log10().add(1).div(50).mul(1.8);
                if (bonus.gt(16.38)) bonus = new Decimal(16.38);
                return bonus;
            },
            effectDisplay() { return `+${format(this.effect())}`; }
        },
        91: {
            title: "陨星",
            description: "解锁星星",
            cost: new Decimal("1e33"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 85),
        },
        92: {
            title: "无限膨胀",
            description: "无限获取 ×5<br>通用指数 ×1.05",
            cost: new Decimal("1e40"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 91) && player.inf.stars.gte(3),
            effect() { return new Decimal(5); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        93: {
            title: "无限再膨胀",
            description: "无限获取 ×10<br>无限次数加成星尘获取",
            cost: new Decimal("1e50"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 92) && player.inf.stars.gte(5),
            effect() { return new Decimal(10); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        94: {
            title: "小游戏time！",
            description: "解锁小游戏1",
            cost: new Decimal("1e60"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 93) && player.inf.stars.gte(8),
        },
        95: {
            title: "我保证不是最后一",
            description: "永恒前最后的升级了<br>星尘获取 ×100",
            cost: new Decimal("8.88e88"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 94) && player.inf.stars.gte(16),
            effect() { return new Decimal(100); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        101: {
            title: "速度要开始增长了",
            description: "IP 加成星尘获取",
            cost: new Decimal("1e100"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 95) && player.inf.stars.gte(19),
            effect() {
                let ip = player.inf.points || new Decimal(0);
                return ip.add(1).log10().add(1);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        102: {
            title: "降本增效",
            description: "所有颜色工厂价格倍率 -1",
            cost: new Decimal("1e115"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 101) && player.inf.stars.gte(23),
            effect() { return new Decimal(1); },
            effectDisplay() { return `-${format(this.effect())}`; }
        },
        103: {
            title: "降本增效II",
            description: "所有颜色工厂价格倍率 ^0.8",
            cost: new Decimal("1e120"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 102) && player.inf.stars.gte(23),
            effect() { return new Decimal(0.8); },
            effectDisplay() { return `^${format(this.effect())}`; }
        },
        104: {
            title: "无限大助推",
            description: "IP 加成无限获取",
            cost: new Decimal("1e130"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 103),
            effect() {
                let ip = sanitizeDec(player.inf.points, 0);
                return new Decimal(1).add(ip.add(1).log10().pow(0.5));
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        105: {
            title: "下一阶段",
            description: "解锁递进器层级",
            cost: new Decimal("1e145"),
            currencyLayer: "inf", currencyInternalName: "points", currencyDisplayName: "无限点数",
            unlocked: () => hasUpgrade('inf', 104),
        },
    },
    challenges: {
        rows: 3,
        cols: 3,
        11: { name: "离子化速度", challengeDescription: "晋升2和4被禁用", rewardDescription: "晋升2指数+0.1，晋升4指数+0.075", goal: new Decimal("1.8e308"), unlocked: () => true },
        12: { name: "下降", challengeDescription: "颜色乘数获取最终速度^0.69", rewardDescription: "颜色乘数获取*2", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 11) },
        13: { name: "第一根源", challengeDescription: "通用指数-0.4", rewardDescription: "通用指数+0.03", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 12) },
        21: { name: "陡峭攀升", challengeDescription: "转生和晋升收益^0.4（包括pm、prm1～4effect）", rewardDescription: "所有晋升获得免费等级+3", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 13) },
        22: { name: "被解雇", challengeDescription: "所有晋升收益大幅削弱", rewardDescription: "所有晋升收益小幅提升", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 21) },
        23: { name: "枯竭", challengeDescription: "点数获取每秒/5", rewardDescription: "所有生成器效果*2", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 22) },
        31: { name: "二次划分", challengeDescription: "所有倍率/2（仅包括颜色乘数基础效率、pe、pm、晋升经验获取、前三个晋升效果）", rewardDescription: "所有倍率*1.2", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 23) },
        32: { name: "反升", challengeDescription: "晋升被禁用（无法购买、获取经验）", rewardDescription: "晋升价格基础-0.13", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 31) },
        33: { name: "孤立主义", challengeDescription: "你只能购买前四种颜色乘数", rewardDescription: "无限获取*2、所有颜色价格倍率^0.9", goal: new Decimal("1.8e308"), unlocked: () => hasChallenge('inf', 32) },
    },
    doReset(resettingLayer) { hardResetAll(); },
    clickables: {
        11: {
            title() { return "进行无限重置"; },
            display() {
                let can = player.points && player.points.gte("1.7976e308");
                let ipGain = getInfinityIP(player.points);
                return `<div style="font-size:18px;margin:10px 0;">重置以获得 <span style="color:#ff66dd;font-weight:bold;">${format(ipGain)}</span> 无限点数</div>`;
            },
            canClick() { return player.points && player.points.gte("1.7976e308"); },
            onClick() { doInfinityReset(); },
            style() {
                let can = player.points && player.points.gte("1.7976e308");
                return {
                    "width": "320px", "height": "140px", "min-height": "140px", "border-radius": "10px",
                    "border": "2px solid " + (can ? "#ff66dd" : "#555555"),
                    "background-color": can ? "#3b1b3b" : "#2a2a2a", "color": "#ffffff",
                    "cursor": can ? "pointer" : "not-allowed", "opacity": can ? "1" : "0.7",
                    "padding": "8px", "text-align": "center", "transition": "background-color 0.15s, border-color 0.15s",
                };
            },
        },
        12: {
            title() { return "打破无限"; },
            display() {
                let on = player.inf.challenge_broken;
                return `打破无限<br>${on ? "<span style='color:#7fff7f;'>已开启</span>" : "<span style='color:#ff7f7f;'>已关闭</span>"}<br>开启后分数突破 1.8e308 上限`;
            },
            unlocked() { 
                let challConfig = layers.inf.challenges;
                let ids = Object.keys(challConfig).filter(k => !isNaN(k));
                return ids.length > 0 && ids.every(id => hasChallenge('inf', parseInt(id)));
            },
            canClick() { return true; },
            onClick() { player.inf.challenge_broken = !player.inf.challenge_broken; },
            style() { 
                let on = player.inf.challenge_broken;
                return { 
                    "width": "300px", "height": "80px", "font-size": "16px", "color": "#ffffff", 
                    "background-color": on ? "#1b3a1b" : "#333", 
                    "border": "2px solid #ffd700", "border-radius": "8px", "cursor": "pointer" 
                }; 
            }
        }
    },
    microtabs: {
        main: {
            "升级": { content: ["upgrades"] },
            "生成器": {
                content: [
                    ["display-text", function() {
                        ensureInfinityData();
                        let ge = getEffectiveGE();
                        let gp = sanitizeDec(player.inf.gp, 0);
                        let gpMult = getGPMult(gp, ge);
                        return `<div style="font-size:20px;color:#fefefe;margin-bottom:15px;line-height: 1.8;">
                                    你拥有 <h2 style="color: #00ff00; display: inline; margin: 0; text-shadow: 0px 0px 5px #00ff00;">${format(gp)}</h2><sup><h2 style="color: #00ffff; display: inline; margin: 0; text-shadow: 0px 0px 5px #00ffff;">${format(ge)}</h2></sup> 生成器能量<br>
                                    加成各种颜色乘数获取 * <h2 style="color: #87ceeb; display: inline; margin: 0; text-shadow: 0px 0px 5px #87ceeb;">${format(gpMult)}</h2>
                                </div>`;
                    }],
                    ["row", [["buyable", 11], ["buyable", 12], ["buyable", 13], ["buyable", 14], ["buyable", 15]]],
                    ["row", [["buyable", 21], ["buyable", 22], ["buyable", 23], ["buyable", 24], ["buyable", 25]]],
                    ["display-text", function() {
                        return `<div style="margin-top: 16px; font-size: 14px; color: #aaaaaa; text-align: center;">生成器能量效果的软上限已于 v1.006 删掉</div>`;
                    }]
                ]
            },
                                             "挑战": {
                content: [
                    ["display-text", function() {
                        let count = getChallengesCompleted();
                        let ipMult = 1 + count;
                        return `<div style="font-size:20px; margin-bottom:6px;">无限挑战完成数：<h2 style="color:#ff66dd; display:inline; margin:0; text-shadow:0px 0px 5px #ff66dd;">${count}</h2> / <h2 style="color:#ff66dd; display:inline; margin:0; text-shadow:0px 0px 5px #ff66dd;">9</h2></div>
                            <div style="font-size:20px; margin-bottom:6px;">加成无限点数获取：<h2 style="color:#ff66dd; display:inline; margin:0; text-shadow:0px 0px 5px #ff66dd;">×${ipMult}</h2></div>`;
                    }],
                    "challenges",
                    ["display-text", "<br><br>"],
                    ["row", [["clickable", 12]]],
                    ["display-text", "<div style='color:#aaa; font-size:14px; margin-top:8px;'>如果出现无限挑战达到指定分数却无法完成时 可尝试刷新页面</div>"]
                ],
                unlocked: () => hasUpgrade('inf', 22)
            },
            "星星": {
                content: [
                    ["display-text", function() {
                        ensureInfinityData();
                        let stars = sanitizeDec(player.inf.stars, 0);
                        let stardust = sanitizeDec(player.inf.stardust, 0);
                        let sdGain = getStardustGain();
                        let sdEff = getStardustEffect();
                        let base = getStarBase();
                        let exp = getStarExponent();
                        return `<div style="font-size:20px;color:#fefefe;margin-bottom:15px;line-height: 1.8;">
                            你拥有 <h2 style="color: #ffd700; display: inline; margin: 0; text-shadow: 0px 0px 5px #ffd700;">${formatWhole(stars)}</h2> 颗星星<br>
                            星尘：<h2 style="color: #87ceeb; display: inline; margin: 0; text-shadow: 0px 0px 5px #87ceeb;">${format(stardust)}</h2><br>
                            每秒产生星尘：<h2 style="color: #87ceeb; display: inline; margin: 0; text-shadow: 0px 0px 5px #87ceeb;">${format(sdGain)}</h2><br>
                            星尘效果（加成所有生成器）：×<h2 style="color: #87ceeb; display: inline; margin: 0; text-shadow: 0px 0px 5px #87ceeb;">${format(sdEff)}</h2><br>
                            星星基础：${format(base)}　星星指数：${format(exp)}
                        </div>`;
                    }],
                    ["row", [["buyable", 31]]],
                    ["display-text", "<div style='color:#fefefe; font-size:18px; margin:10px 0;'>星星购买项（花费 IP）</div>"],
                    ["row", [["buyable", 32], ["buyable", 33]]],
                    ["display-text", "<div style='color:#fefefe; font-size:18px; margin:10px 0;'>星尘购买项（花费星尘）</div>"],
                    ["row", [["buyable", 41], ["buyable", 42]]],
                    ["row", [["buyable", 51], ["buyable", 52]]]
                ],
                unlocked: () => hasUpgrade('inf', 91)
            }
        }
    },
    buyables: _infBuyables,
    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        "main-display",
        ["display-text", function() {
            ensureInfinityData();
            return `<div style="font-size:20px;color:#fefefe;margin-bottom:10px;margin-top:5px;">你有 <h2 style="color: #ff66dd; display: inline; margin: 0; text-shadow: 0px 0px 5px #ff66dd;">${format(player.inf.infinity)}</h2> 无限</div>`;
        }],
        ["clickable", 11],
        ["microtabs", "main"]
    ]
})

addLayer("prog", {
    name: "递进器",
    symbol: "递进器",
    position: 1,
    row: 3,
    color: "#67eef0",
    type: "none",
    resource: "递进能量",
    resetsNothing: true,
    startData() { return {
        unlocked: true,
        points: new Decimal(1),
        cores: new Decimal(0),
        buyables: { 11: new Decimal(0), 12: new Decimal(0), 13: new Decimal(0) }
    }},
    layerShown() { return hasUpgrade('inf', 105); },

    update(diff) {
        ensureProgData();
        let energy = getProgEnergy();

        let lvl12 = sanitizeDec(player.prog.buyables[12], 0);
        let rate = new Decimal(10).div(9).pow(lvl12);

        let lvl11 = sanitizeDec(player.prog.buyables[11], 0);
        let multPerStep = new Decimal(1).add(lvl11.div(100));

        let steps = rate.mul(diff);
        if (steps.gt(0) && multPerStep.gt(1)) {
            let factor = multPerStep.pow(steps);
            if (factor.isFinite() && !factor.isNaN()) {
                energy = energy.mul(factor);
            }
        }

        if (energy.gt("1.8e308")) energy = new Decimal("1.8e308");
        if (energy.lt(1)) energy = new Decimal(1);
        player.prog.points = energy;
    },

    buyables: {
        11: {
            title: "递进加倍",
            cost(x) { return new Decimal(10).pow(new Decimal(140).add(new Decimal(15).mul(x))); },
            display() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[11], 0);
                let price = new Decimal(10).pow(new Decimal(140).add(new Decimal(15).mul(lvl)));
                return `<div>等级：${formatWhole(lvl)} / 100</div>
                    <div>效果：递进倍率 +${format(lvl)}%</div>
                    <div>价格：${format(price)} 无限点数</div>`;
            },
            canAfford() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[11], 0);
                if (lvl.gte(100)) return false;
                let price = new Decimal(10).pow(new Decimal(140).add(new Decimal(15).mul(lvl)));
                return player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
            },
            buy() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[11], 0);
                if (lvl.gte(100)) return;
                let price = new Decimal(10).pow(new Decimal(140).add(new Decimal(15).mul(lvl)));
                if (!player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
                if (!player.inf.points.gte(price)) return;
                player.inf.points = player.inf.points.sub(price);
                player.prog.buyables[11] = lvl.add(1);
            },
        },
        12: {
            title: "递进速率",
            cost(x) { return new Decimal(10).pow(new Decimal(140).add(new Decimal(10).mul(x))); },
            display() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[12], 0);
                let price = new Decimal(10).pow(new Decimal(140).add(new Decimal(10).mul(lvl)));
                let speed = new Decimal(10).div(9).pow(lvl);
                return `<div>等级：${formatWhole(lvl)} / 65</div>
                    <div>效果：递进速度 ${format(speed)} 次/秒</div>
                    <div>价格：${format(price)} 无限点数</div>`;
            },
            canAfford() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[12], 0);
                if (lvl.gte(65)) return false;
                let price = new Decimal(10).pow(new Decimal(140).add(new Decimal(10).mul(lvl)));
                return player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
            },
            buy() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[12], 0);
                if (lvl.gte(65)) return;
                let price = new Decimal(10).pow(new Decimal(140).add(new Decimal(10).mul(lvl)));
                if (!player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
                if (!player.inf.points.gte(price)) return;
                player.inf.points = player.inf.points.sub(price);
                player.prog.buyables[12] = lvl.add(1);
            },
        },
        13: {
            title: "递进坍缩",
            cost(x) { return new Decimal(10).pow(new Decimal(170).add(new Decimal(25).mul(x))); },
            display() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[13], 0);
                let price = new Decimal(10).pow(new Decimal(170).add(new Decimal(25).mul(lvl)));
                return `<div>等级：${formatWhole(lvl)}</div>
                    <div>效果：坍缩上限 ${format(lvl)}</div>
                    <div>价格：${format(price)} 无限点数</div>`;
            },
            canAfford() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[13], 0);
                let price = new Decimal(10).pow(new Decimal(170).add(new Decimal(25).mul(lvl)));
                return player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
            },
            buy() {
                ensureProgData();
                let lvl = sanitizeDec(player.prog.buyables[13], 0);
                let price = new Decimal(10).pow(new Decimal(170).add(new Decimal(25).mul(lvl)));
                if (!player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
                if (!player.inf.points.gte(price)) return;
                player.inf.points = player.inf.points.sub(price);
                player.prog.buyables[13] = lvl.add(1);
            },
        },
    },

    clickables: {
        11: {
            title() { return "递进坍缩"; },
            display() {
                ensureProgData();
                let energyFull = getProgEnergy().gte("1.8e308");
                let cores = getProgCores();
                let limit = sanitizeDec(player.prog.buyables[13], 0);
                let notFull = cores.lt(limit);
                let can = energyFull && notFull;
                let status;
                if (!notFull) status = "<span style='color:#ff7f7f;'>已达坍缩上限</span>";
                else if (!energyFull) status = "<span style='color:#ff7f7f;'>能量未满</span>";
                else status = "<span style='color:#7fff7f;'>已就绪</span>";
                return `递进坍缩<br>${status}<br>重置递进能量并 +1 核心（购买项保留）<br>核心：${formatWhole(cores)} / ${formatWhole(limit)}`;
            },
            canClick() {
                ensureProgData();
                return getProgEnergy().gte("1.8e308") && getProgCores().lt(sanitizeDec(player.prog.buyables[13], 0));
            },
            onClick() {
                ensureProgData();
                if (!getProgEnergy().gte("1.8e308")) return;
                if (getProgCores().gte(sanitizeDec(player.prog.buyables[13], 0))) return;
                player.prog.points = new Decimal(1);
                player.prog.cores = getProgCores().add(1);
            },
            style() {
                ensureProgData();
                let can = getProgEnergy().gte("1.8e308") && getProgCores().lt(sanitizeDec(player.prog.buyables[13], 0));
                return {
                    "width": "320px", "height": "130px", "min-height": "130px", "border-radius": "10px",
                    "border": "2px solid " + (can ? "#67eef0" : "#555555"),
                    "background-color": can ? "#173b3d" : "#2a2a2a", "color": "#ffffff",
                    "cursor": can ? "pointer" : "not-allowed", "opacity": can ? "1" : "0.7",
                    "padding": "8px", "text-align": "center",
                };
            },
        },
    },

    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        "main-display",
        ["display-text", function() {
            ensureProgData();
            let lvl11 = sanitizeDec(player.prog.buyables[11], 0);
            let lvl12 = sanitizeDec(player.prog.buyables[12], 0);
            let multPerStep = new Decimal(1).add(lvl11.div(100));
            let rate = new Decimal(10).div(9).pow(lvl12);
            let devSpeed = (player.devSpeed && player.devSpeed > 0) ? new Decimal(player.devSpeed) : new Decimal(1);
            let perSecond = multPerStep.pow(rate.mul(devSpeed));
            return `<div style="font-size:16px; color:#aaa; margin-top:4px;">每秒递进器实际增长倍率：×<h2 style="color:#67eef0; display:inline; margin:0; text-shadow:0px 0px 5px #67eef0;">${format(perSecond)}</h2>（已计入时间加速 ×${format(devSpeed)}）</div>`;
        }],
        ["display-text", function() {
            ensureProgData();
            let eff = getProgEffect();
            let energy = getProgEnergy();
            return `<div style="font-size:18px; margin-top:6px;">递进能量效果（加成所有生成器）：×<h2 style="color:#67eef0; display:inline; margin:0; text-shadow:0px 0px 5px #67eef0;">${format(eff)}</h2></div>
                    <div style="font-size:14px; color:#aaa; margin-top:2px;">公式：[lg(10 + ${format(energy)})]^${format(new Decimal(3).add(getProgCoreExpBonus()))}</div>`;
        }],
        ["display-text", function() {
            ensureProgData();
            let cores = getProgCores();
            let limit = sanitizeDec(player.prog.buyables[13], 0);
            return `<div style="font-size:18px; margin-top:6px;">递进核心数量：<h2 style="color:#00d7ff; display:inline; margin:0; text-shadow:0px 0px 5px #00d7ff;">${formatWhole(cores)}</h2> / <h2 style="color:#00d7ff; display:inline; margin:0; text-shadow:0px 0px 5px #00d7ff;">${formatWhole(limit)}</h2></div>`;
        }],
                ["display-text", function() {
                ensureProgData();
                let cores = getProgCores();
                if (cores.lte(0)) return "";
                let expBonus = getProgCoreExpBonus();
                let geBonus = getProgCoreGEBonus();
                let perCore = (typeof hasMilestone === 'function' && hasMilestone('et', 3)) ? 20 : 10;
                let ipMult = new Decimal(perCore).pow(cores);
            return `<div style="font-size:16px; color:#aaa; margin-top:4px; line-height: 1.8;">
                核心效果：递进效果指数 +<h2 style="color:#67eef0; display:inline; margin:0; text-shadow:0px 0px 5px #67eef0;">${format(expBonus)}</h2> ｜ 生成器指数 +<h2 style="color:#00d7ff; display:inline; margin:0; text-shadow:0px 0px 5px #00d7ff;">${format(geBonus)}</h2> ｜ IP 获取 ×<h2 style="color:#ff66dd; display:inline; margin:0; text-shadow:0px 0px 5px #ff66dd;">${format(ipMult)}</h2>
            </div>`;
        }],
        ["display-text", "<br>"],
        ["row", [["buyable", 11], ["buyable", 12], ["buyable", 13]]],
        ["display-text", "<br>"],
        ["clickable", 11],
        ["display-text", function() {
            let t = getProgTimeToNextCore();
            return `<div style="font-size:14px; color:#aaa; margin-top:4px;">距离下一个递进核心：<span style="color:#67eef0;">${formatProgTime(t)}</span></div>`;
        }],
        ["display-text", function() {
            let t = getProgTimeToMaxCores();
            return `<div style="font-size:14px; color:#aaa; margin-top:2px;">距离最大递进核心：<span style="color:#67eef0;">${formatProgTime(t)}</span></div>`;
        }],
        ["display-text", function() {
        return `<div style="margin-top: 18px; font-size: 14px; color: #aaaaaa; line-height: 1.8; text-align: center;">
                由于平衡问题，我们引入了类生成器内容<br>
                递进器的内容并不止于此，请等待后续更新
            </div>`;
        }],
        ],
})

addLayer("etside", {
    name: "etsideLayer",
    symbol() { return '↓ 永恒 ↓' },
    symbolI18N() { return '↓ Eternity ↓' },
    small: true,
    nodeStyle: { "font-size": "15px", "height": "30px" },
    position: 0,
    row: 4,
    startData() { return { unlocked: true, points: new Decimal(0) } },
    color: "#fefefe",
    type: "none",
    tooltip() { return false },
    layerShown() { return hasAchievement('ach', 106); },
    tabFormat: []
})

addLayer("et", {
    name: "永恒",
    symbol: "永恒",
    position: 1,
    row: 4,
    color: "#1992fe",
    type: "none",
    resource: "永恒点数",
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
        etr: new Decimal(0),
        ap: new Decimal(0),
        challenges: {},
        challengeCounts: {},
        activeChallenge: null,
        lastActiveChallenge: null,
        lab: {
            lp: new Decimal(0),
            rp: new Decimal(0),
            add: new Decimal(0),
            factor: new Decimal(1),
            exponent: new Decimal(1)
        },
        sn: new Decimal(0)
    }},
    layerShown() { return hasAchievement('ach', 106); },

        update(diff) {
        ensureEternityData();
        
        // 不在挑战时清空 lastActiveChallenge，保证每次进入都能触发一次重置
        if (!player.et.activeChallenge) {
            player.et.lastActiveChallenge = null;
        }
        
        // 进入挑战检测：activeChallenge 非空且与上次不同 → 强制无奖励永恒重置
        if (player.et.activeChallenge && player.et.lastActiveChallenge !== player.et.activeChallenge) {
            player.et.lastActiveChallenge = player.et.activeChallenge;
            doEternityReset(true);
        }
        
        // 完成检测
        if (player.et.activeChallenge && player.points && player.points.gte("1e30000")) {
            let id = player.et.activeChallenge;
            let count = getEternityChallengeCount(id);
            if (count < 5) {
                player.et.challengeCounts[id] = count + 1;
                player.et.ap = sanitizeDec(player.et.ap, 0).add(1);
            }
            if (getEternityChallengeCount(id) >= 5) {
                player.et.challenges[id] = true;
            }
            player.et.activeChallenge = null;
            player.et.lastActiveChallenge = null;
            resetForEternityChallenge();
        }
    },

    doReset(resettingLayer) {
        doEternityReset(true);
    },

    milestones: {
        1: {
            requirementDescription: "1 永恒",
            effectDescription: "保留此前涉及到自动化的无限升级以及此前所有层级的解锁",
            done() { return player.et && player.et.etr.gte(1); },
            unlocked: () => true
        },
        2: {
            requirementDescription: "2 永恒",
            effectDescription: "解锁永恒升级",
            done() { return player.et && player.et.etr.gte(2); },
            unlocked: () => hasMilestone('et', 1)
        },
        11: {
            requirementDescription: "拥有 1 个永恒升级",
            effectDescription: "解锁自动购买无限升级",
            done() { return player.et && player.et.upgrades && player.et.upgrades.length >= 1; },
            unlocked: () => hasMilestone('et', 2)
        },
        12: {
            requirementDescription: "拥有 4 个永恒升级",
            effectDescription: "你可以最大购买无限生成器",
            done() { return player.et && player.et.upgrades && player.et.upgrades.length >= 4; },
            unlocked: () => hasMilestone('et', 11)
        },
        3: {
            requirementDescription: "3 永恒",
            effectDescription: "每个递进核心提供的 IP 加成 ×2（10× → 20×/个）",
            done() { return player.et && player.et.etr.gte(3); },
            unlocked: () => hasMilestone('et', 2)
        },
        4: {
            requirementDescription: "5 永恒",
            effectDescription: "解锁永恒挑战",
            done() { return player.et && player.et.etr.gte(5); },
            unlocked: () => hasMilestone('et', 3)
        },
        5: {
            requirementDescription: "7 永恒",
            effectDescription: "解锁自动购买无限生成器，且不消耗 IP",
            done() { return player.et && player.et.etr.gte(7); },
            unlocked: () => hasMilestone('et', 4)
        },
        13: {
            requirementDescription: "拥有 7 个永恒升级",
            effectDescription: "解锁实验室",
            done() { return player.et && player.et.upgrades && player.et.upgrades.length >= 7; },
            unlocked: () => hasMilestone('et', 12)
        },
    },

    upgrades: {
        rows: 11,
        cols: 5,
        11: {
            title: "永恒增益IP",
            description: "永恒次数加成 IP 获取",
            cost: new Decimal(1),
            currencyLayer: "et", currencyInternalName: "ap", currencyDisplayName: "升级点",
            unlocked: () => true,
            effect() {
                if (player.et && player.et.etr) {
                    return sanitizeDec(player.et.etr, 0).max(1);
                }
                return new Decimal(1);
            },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        12: {
            title: "通用指数加成I",
            description: "通用指数 +0.02",
            cost: new Decimal(1),
            currencyLayer: "et", currencyInternalName: "ap", currencyDisplayName: "升级点",
            unlocked: () => true,
            effect() { return new Decimal(0.02); },
            effectDisplay() { return `+${format(this.effect())}`; }
        },
        13: {
            title: "通用指数加成II",
            description: "通用指数 +0.03",
            cost: new Decimal(2),
            currencyLayer: "et", currencyInternalName: "ap", currencyDisplayName: "升级点",
            unlocked: () => true,
            effect() { return new Decimal(0.03); },
            effectDisplay() { return `+${format(this.effect())}`; }
        },
        14: {
            title: "生产效率I",
            description: "生产速度 ×1.4",
            cost: new Decimal(3),
            currencyLayer: "et", currencyInternalName: "ap", currencyDisplayName: "升级点",
            unlocked: () => true,
            effect() { return new Decimal(1.4); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
        15: {
            title: "生产效率II",
            description: "生产速度 ×2.5",
            cost: new Decimal(3),
            currencyLayer: "et", currencyInternalName: "ap", currencyDisplayName: "升级点",
            unlocked: () => true,
            effect() { return new Decimal(2.5); },
            effectDisplay() { return `×${format(this.effect())}`; }
        },
    },

    challenges: {
        rows: 2,
        cols: 5,
        11: {
            name: "慢如蜗牛",
            goal: new Decimal("1e30000"),
            currencyDisplayName: "分",
            unlocked: () => hasMilestone('et', 4),
            doReset: function() {
                doEternityReset(true);
            },
            fullDisplay: function() {
                let count = getEternityChallengeCount(11);
                let penalties = ETERNITY_CHALLENGE_PENALTY_MAP[11];
                let rewards = ETERNITY_CHALLENGE_REWARD_MAP[11];
                let curReward = count > 0 ? rewards[count - 1] : 1;
                let nextPenalty = count < penalties.length ? penalties[count] : null;
                let nextReward = count < rewards.length ? rewards[count] : null;
                let curStr = `×${curReward}`;
                let nextStr = nextReward ? `生产速度 ×${nextReward}` : `已满`;
                let penaltyStr = nextPenalty ? `生产速度 /${nextPenalty}` : `—`;
                return `<div style="text-align:left; line-height:1.6;">
                    <div style="color:#333;">已完成：${count} / 5</div>
                    <div>惩罚：${penaltyStr}</div>
                    <div>目标：1e30000 分</div>
                    <div>奖励：生产速度 ${curStr}（当前）</div>
                    <div>下一次：${nextStr}</div>
                </div>`;
            },
        },
    },

    clickables: {
        11: {
            title() { return "进行永恒重置"; },
            display() {
                let can = canEternity();
                let gain = getEternityGain();
                return `<div style="font-size:18px;margin:10px 0;">重置以获得 <span style="color:#1992fe;font-weight:bold;">${format(gain)}</span> 永恒点数</div>`;
            },
            canClick() { return canEternity(); },
            onClick() { doEternityReset(); },
            style() {
                let can = canEternity();
                return {
                    "width": "320px", "height": "140px", "min-height": "140px", "border-radius": "10px",
                    "border": "2px solid " + (can ? "#1992fe" : "#555555"),
                    "background-color": can ? "#15273d" : "#2a2a2a", "color": "#ffffff",
                    "cursor": can ? "pointer" : "not-allowed", "opacity": can ? "1" : "0.7",
                    "padding": "8px", "text-align": "center", "transition": "background-color 0.15s, border-color 0.15s",
                };
            }
        },
        12: {
            title() { return "重置永恒升级"; },
            display() {
                ensureEternityData();
                let upgs = player.et.upgrades || [];
                let refund = new Decimal(0);
                for (let id of upgs) {
                    let u = layers.et.upgrades[id];
                    if (u && u.cost !== undefined) refund = refund.add(new Decimal(u.cost));
                }
                return `重置所有永恒升级并强制进行一次永恒重置<br>将返还 <b>${format(refund)}</b> 点升级点数`;
            },
            canClick() { return true; },
            onClick() {
                ensureEternityData();
                let upgs = player.et.upgrades || [];
                let refund = new Decimal(0);
                for (let id of upgs) {
                    let u = layers.et.upgrades[id];
                    if (u && u.cost !== undefined) refund = refund.add(new Decimal(u.cost));
                }
                if (upgs.length > 0) {
                    player.et.ap = sanitizeDec(player.et.ap, 0).add(refund);
                    player.et.upgrades = [];
                }
                doEternityReset(true);
            },
            style() {
                return {
                    "width": "320px", "height": "110px", "min-height": "110px", "border-radius": "10px",
                    "border": "2px solid #ff6699",
                    "background-color": "#3d1b2a", "color": "#ffffff",
                    "cursor": "pointer", "opacity": "1",
                    "padding": "8px", "text-align": "center",
                };
            }
        },
    },

    buyables: {
        rows: 1,
        cols: 3,
        11: {
            title: "点数购买升级点",
            cost(x) { return new Decimal(10).pow(new Decimal(50000).add(new Decimal(25000).mul(x))); },
            display() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[11], 0);
                let price = new Decimal(10).pow(new Decimal(50000).add(new Decimal(25000).mul(lvl)));
                return `<div>等级：${formatWhole(lvl)}</div>
                    <div>购买后获得 1 升级点</div>
                    <div>价格：${format(price)} 点数</div>`;
            },
            canAfford() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[11], 0);
                let price = new Decimal(10).pow(new Decimal(50000).add(new Decimal(25000).mul(lvl)));
                return player.points && !player.points.isNaN() && player.points.isFinite() && player.points.gte(price);
            },
            buy() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[11], 0);
                let price = new Decimal(10).pow(new Decimal(50000).add(new Decimal(25000).mul(lvl)));
                if (!player.points || player.points.isNaN() || !player.points.isFinite()) return;
                if (!player.points.gte(price)) return;
                player.points = player.points.sub(price);
                player.et.buyables[11] = lvl.add(1);
                player.et.ap = sanitizeDec(player.et.ap, 0).add(1);
            },
        },
        12: {
            title: "IP购买升级点",
            cost(x) {
                let c = new Decimal(10).pow(new Decimal(300).add(new Decimal(8).mul(x)));
                return c.max(1);
            },
            display() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[12], 0);
                let price = new Decimal(10).pow(new Decimal(300).add(new Decimal(8).mul(lvl))).max(1);
                return `<div>等级：${formatWhole(lvl)}</div>
                    <div>购买后获得 1 升级点</div>
                    <div>价格：${format(price)} 无限点数</div>`;
            },
            canAfford() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[12], 0);
                let price = new Decimal(10).pow(new Decimal(300).add(new Decimal(8).mul(lvl))).max(1);
                return player.inf && player.inf.points && !player.inf.points.isNaN() && player.inf.points.isFinite() && player.inf.points.gte(price);
            },
            buy() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[12], 0);
                let price = new Decimal(10).pow(new Decimal(300).add(new Decimal(8).mul(lvl))).max(1);
                if (!player.inf || !player.inf.points || player.inf.points.isNaN() || !player.inf.points.isFinite()) return;
                if (!player.inf.points.gte(price)) return;
                player.inf.points = player.inf.points.sub(price);
                player.et.buyables[12] = lvl.add(1);
                player.et.ap = sanitizeDec(player.et.ap, 0).add(1);
            },
        },
        13: {
            title: "EP购买升级点",
            cost(x) {
                let c = new Decimal(2).pow(x)
                    .mul(new Decimal(3).pow(new Decimal(x).sub(50)).max(1))
                    .mul(new Decimal(5).pow(new Decimal(x).sub(150)).max(1));
                return c.max(1);
            },
            display() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[13], 0);
                let price = new Decimal(2).pow(lvl)
                    .mul(new Decimal(3).pow(lvl.sub(50)).max(1))
                    .mul(new Decimal(5).pow(lvl.sub(150)).max(1)).max(1);
                return `<div>等级：${formatWhole(lvl)}</div>
                    <div>购买后获得 1 升级点</div>
                    <div>价格：${format(price)} 永恒点数</div>`;
            },
            canAfford() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[13], 0);
                let price = new Decimal(2).pow(lvl)
                    .mul(new Decimal(3).pow(lvl.sub(50)).max(1))
                    .mul(new Decimal(5).pow(lvl.sub(150)).max(1)).max(1);
                return player.et && player.et.points && !player.et.points.isNaN() && player.et.points.isFinite() && player.et.points.gte(price);
            },
            buy() {
                ensureEternityData();
                let lvl = sanitizeDec(player.et.buyables[13], 0);
                let price = new Decimal(2).pow(lvl)
                    .mul(new Decimal(3).pow(lvl.sub(50)).max(1))
                    .mul(new Decimal(5).pow(lvl.sub(150)).max(1)).max(1);
                if (!player.et || !player.et.points || player.et.points.isNaN() || !player.et.points.isFinite()) return;
                if (!player.et.points.gte(price)) return;
                player.et.points = player.et.points.sub(price);
                player.et.buyables[13] = lvl.add(1);
                player.et.ap = sanitizeDec(player.et.ap, 0).add(1);
            },
        },
    },

    microtabs: {
        main: {
            "里程碑": {
                content: [
                    ["display-text", function() {
                        ensureEternityData();
                        let etr = getCurrentEtr();
                        let mult = getEternityMultBonus(etr);
                        let infB = getEternityInfBonus(etr);
                        let gpB = getEternityGPBonus(etr);
                        let sd = getEternityStardustBonus(etr);
                        let h2 = (c, v) => `<h2 style="color:${c}; display:inline; margin:0; text-shadow:0px 0px 5px ${c};">${format(v)}</h2>`;
                        return `<div style="font-size:16px; color:#aaa; margin-top:4px;">永恒加成：</div>
                        <div style="display:flex; flex-wrap:wrap; gap:8px 22px; justify-content:center; margin-top:4px; font-size:15px;">
                            <div>乘数获取：×${h2('#ff5555', mult)}</div>
                            <div>工厂效率：×${h2('#ff9900', mult)}</div>
                            <div>晋升经验：×${h2('#4bdc13', mult)}</div>
                            <div>无限获取：×${h2('#ff66dd', infB)}</div>
                            <div>GP 获取：×${h2('#00ff00', gpB)}</div>
                            <div>星尘获取：×${h2('#87ceeb', sd)}</div>
                        </div>`;
                    }],
                    ["display-text", "<br>"],
                    ["microtabs", "milsub"]
                ]
            },
            "升级": {
                unlocked: () => hasMilestone('et', 2),
                content: [
                    ["display-text", function() {
                        ensureEternityData();
                        let total = sanitizeDec(player.et.buyables[11], 0)
                            .add(sanitizeDec(player.et.buyables[12], 0))
                            .add(sanitizeDec(player.et.buyables[13], 0));
                        let cur = sanitizeDec(player.et.ap, 0);
                        return `<div style="font-size:20px; margin-top:5px;">升级点数：<h2 style="color:#ff6699; display:inline; margin:0; text-shadow:0px 0px 5px #ff6699;">${format(cur)}</h2> / <h2 style="color:#ff6699; display:inline; margin:0; text-shadow:0px 0px 5px #ff6699;">${format(total)}</h2></div>`;
                    }],
                    ["display-text", function() {
                        ensureEternityData();
                        let upgs = (player.et.upgrades || []).length;
                        return `<div style="font-size:16px; margin-top:3px;">已购买永恒升级：<h2 style="color:#ff6699; display:inline; margin:0; text-shadow:0px 0px 5px #ff6699;">${formatWhole(upgs)}</h2> 个</div>`;
                    }],
                    ["display-text", "<br>"],
                    "upgrades",
                    ["display-text", "<br>"],
                    "buyables",
                    ["display-text", "<br>"],
                    ["clickable", 12],
                ]
            },
                       "挑战": {
                unlocked: () => hasMilestone('et', 4),
                content: [
                    ["display-text", function() {
                        ensureEternityData();
                        let done = getEternityChallengesCompletedCount();
                        return `<div style="font-size:20px; margin-top:5px;">
                            永恒挑战完成数：<h2 style="color:#1992fe; display:inline; margin:0; text-shadow:0px 0px 5px #1992fe;">${formatWhole(done)}</h2> / <h2 style="color:#1992fe; display:inline; margin:0; text-shadow:0px 0px 5px #1992fe;">50</h2>
                        </div>
                        <div style="font-size:20px; margin-top:3px;">
                            提供 +<h2 style="color:#ff6699; display:inline; margin:0; text-shadow:0px 0px 5px #ff6699;">${formatWhole(done)}</h2> 免费升级点数
                        </div>`;
                    }],
                    ["display-text", "<br>"],
                    "challenges",
                    ["display-text", function() {
                        return `<div style="margin-top: 10px; font-size: 14px; color: #aaa; text-align: center;">进入挑战时会强制打破无限</div>`;
                    }],
                ]
            },
        },
        milsub: {
            "永恒里程碑": {
                content: [["milestones", [1, 2, 3, 4, 5]]]
            },
            "升级里程碑": {
                content: [["milestones", [11, 12, 13]]]
            },
            "挑战里程碑": {
                content: [
                    ["display-text", "<div style='color:#aaa;'>挑战里程碑（待开发）</div>"]
                ]
            }
        }
    },

    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        "main-display",
        ["display-text", function() {
            ensureEternityData();
            return `<div style="font-size:20px;color:#fefefe;margin-bottom:10px;margin-top:5px;">你有 <h2 style="color: #1992fe; display: inline; margin: 0; text-shadow: 0px 0px 5px #1992fe;">${formatWhole(player.et.etr)}</h2> 永恒</div>`;
        }],
        ["clickable", 11],
        ["microtabs", "main"]
    ]
})