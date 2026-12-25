// ===== 小游戏独立文件 =====

addLayer("side", {
    name: "sideLayer",
    symbol() { return '↓ 支线 ↓' },
    symbolI18N() { return '↓ Side ↓' },
    small: true,
    nodeStyle: { "font-size": "15px", "height": "30px" },
    position: 0,
    row: 1000,
    startData() { return { unlocked: true, points: new Decimal(0) } },
    color: "#fefefe",
    type: "none",
    tooltip() { return false },
    layerShown() { return hasUpgrade('inf', 94) || hasMilestone('et', 1); },
    tabFormat: []
})

addLayer("minigame1", {
    name: "小游戏1",
    symbol: "小游戏1",
    position: 1,
    row: 1000,
    color: "#55ddcc",
    type: "none",
    resource: "数值",
    resetsNothing: true,
    startData() { return { unlocked: true, points: new Decimal(0), gotImaginary: false, credits: new Decimal(0) } },
    layerShown() { return hasUpgrade('inf', 94) || hasMilestone('et', 1); },
    
    milestones: {
        0: {
            requirementDescription: "数值达到 e1.7976e308",
            effectDescription: "解锁小游戏1点数，每次按下指数按钮获得1点",
            done() { return player.minigame1.points.gte("1e1.7976e308"); },
            unlocked() { return hasAchievement('minigame1', 44); }
        },
    },

    upgrades: {
        rows: 5,
        cols: 5,
    },

    achievements: {
        rows: 5, 
        cols: 7,
        11: { name: "你迈出了第一步", tooltip: "数值为 1", done() { return player.minigame1.points.eq(1); }, unlocked: () => true },
        12: { name: "在十进制上越走越远", tooltip: "数值为 10", done() { return player.minigame1.points.eq(10); }, unlocked: () => true },
        13: { name: "six seven！", tooltip: "数值为 67", done() { return player.minigame1.points.eq(67); }, unlocked: () => true },
        14: { name: "niceeeee", tooltip: "数值为 420", done() { return player.minigame1.points.eq(420); }, unlocked: () => true },
        15: { 
            name: "还要怎么样才够", 
            tooltip: "数值为 2<sup>40</sup><br><br>奖励：解锁新按钮", 
            done() { 
                let target = new Decimal(2).pow(40);
                let p = player.minigame1.points;
                return p.gte(target.sub(1)) && p.lte(target.add(1)); 
            }, 
            unlocked: () => true 
        },
        
        21: { name: "十的十次方", tooltip: "达到 10<sup>10</sup>", done() { return player.minigame1.points.gte("1e10"); }, unlocked: () => true },
        22: { name: "古戈尔", tooltip: "达到 10<sup>100</sup>", done() { return player.minigame1.points.gte("1e100"); }, unlocked: () => true },
        23: { name: "无限？", tooltip: "达到 2<sup>1024</sup>", done() { return player.minigame1.points.gte(new Decimal(2).pow(1024)); }, unlocked: () => true },
        24: { name: "快速膨胀", tooltip: "达到 10<sup>1000</sup>", done() { return player.minigame1.points.gte("1e1000"); }, unlocked: () => true },
        25: { name: "疯涨", tooltip: "达到 10<sup>2222</sup><br><br>奖励：解锁新按钮", done() { return player.minigame1.points.gte("1e2222"); }, unlocked: () => true },
        26: { name: "再快一些", tooltip: "达到 10<sup>10000</sup><br><br>奖励：解锁新按钮", done() { return player.minigame1.points.gte("1e10000"); }, unlocked: () => true },
        27: { name: "大涨", tooltip: "达到 10<sup>10<sup>8</sup></sup><br><br>奖励：解锁新按钮", done() { return player.minigame1.points.gte("1e100000000"); }, unlocked: () => true },

        31: { 
            name: "精确计算到6.25", 
            tooltip: "数值为 6.25（正好）<br><br>奖励：星尘获取 ×5", 
            done() { 
                let target = new Decimal(6.25);
                let p = player.minigame1.points;
                return p.gte(target.sub(0.0001)) && p.lte(target.add(0.0001)); 
            }, 
            unlocked: () => true 
        },
        32: { 
            name: "这可能吗？", 
            tooltip: "获得一个大于 1 小于 1.001 的数<br><br>奖励：解锁两个新按钮", 
            done() { 
                return player.minigame1.points.gt(1) && player.minigame1.points.lt(1.001); 
            }, 
            unlocked: () => true 
        },
        33: { 
            name: "无限^-1", 
            tooltip: "数值为 2<sup>-1024</sup><br><br>奖励：解锁新按钮", 
            done() { 
                let target = new Decimal(2).pow(-1024);
                let p = player.minigame1.points;
                return p.gte(target.mul(0.99)) && p.lte(target.mul(1.01)); 
            }, 
            unlocked: () => true 
        },
        34: { 
            name: "都按一遍就好了", 
            tooltip: "数值为 225.4444（精确到 ±0.0001）", 
            done() { 
                let p = player.minigame1.points;
                return p.gte(225.4443) && p.lte(225.4445); 
            }, 
            unlocked: () => true 
        },
        35: { 
            name: "还能再小吗", 
            tooltip: "在数值为正的情况下，使数值小于 10<sup>-10<sup>9</sup></sup><br><br>奖励：解锁新按钮", 
            done() { 
                let target = new Decimal(10).pow(new Decimal(-1e9)); 
                let p = player.minigame1.points;
                return p.gt(0) && p.lt(target); 
            }, 
            unlocked: () => true 
        },

        41: { 
            name: "负数？", 
            tooltip: "数值为 -1（正好达到）", 
            done() { return player.minigame1.points.eq(-1); }, 
            unlocked: () => true 
        },
        42: {
            name: "负无限？",
            tooltip: "数值为 -(2<sup>1024</sup>)<br><br>奖励：无限获取 ×1.6",
            done() {
                let p = player.minigame1.points;
                if (!p.lt(0)) return false; // 必须是负数
                let absP = p.mul(-1); // 取绝对值
                let target = new Decimal(2).pow(1024);
                return absP.gte(target.mul(0.99)) && absP.lte(target.mul(1.01));
            },
            unlocked: () => true
        },
        43: { 
            name: "负的大数", 
            tooltip: "数值低于 -(10<sup>10<sup>9</sup></sup>)<br><br>奖励：解锁新按钮", 
            done() { 
                let target = new Decimal(10).pow(1e9).mul(-1); 
                return player.minigame1.points.lt(target); 
            }, 
            unlocked: () => true 
        },
        44: { 
            name: "虚数？不可能", 
            tooltip: "数值为 i，但你做不到<br><br>奖励：解锁小游戏里程碑和升级界面", 
            done() { return player.minigame1.gotImaginary; }, 
            unlocked: () => true 
        }
    },

    clickables: {
        11: {
            display() { return "+1"; },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.add(1); },
            onHold() { player.minigame1.points = player.minigame1.points.add(1); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        12: {
            display() { return "*2"; },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.mul(2); },
            onHold() { player.minigame1.points = player.minigame1.points.mul(2); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        13: {
            display() { return "*10"; },
            unlocked() { return hasAchievement('minigame1', 15); },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.mul(10); },
            onHold() { player.minigame1.points = player.minigame1.points.mul(10); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        14: {
            display() { return "*6767"; },
            unlocked() { return hasAchievement('minigame1', 25); },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.mul(6767); },
            onHold() { player.minigame1.points = player.minigame1.points.mul(6767); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        15: {
            display() { return "=0"; },
            canClick() { return true; },
            onClick() { player.minigame1.points = new Decimal(0); },
            onHold() { player.minigame1.points = new Decimal(0); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        21: {
            display() { return "^1.01"; },
            unlocked() { return hasAchievement('minigame1', 26); },
            canClick() { return player.minigame1.points.gt(0); }, 
            onClick() { 
                player.minigame1.points = player.minigame1.points.pow(1.01); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            onHold() { 
                player.minigame1.points = player.minigame1.points.pow(1.01); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        22: {
            display() { return "/2"; },
            unlocked() { return hasAchievement('minigame1', 27); },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.div(2); },
            onHold() { player.minigame1.points = player.minigame1.points.div(2); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        23: {
            display() { return "/3"; },
            unlocked() { return hasAchievement('minigame1', 32); },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.div(3); },
            onHold() { player.minigame1.points = player.minigame1.points.div(3); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        24: {
            display() { return "/5"; },
            unlocked() { return hasAchievement('minigame1', 32); },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.div(5); },
            onHold() { player.minigame1.points = player.minigame1.points.div(5); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        25: {
            display() { return "^0.99"; },
            unlocked() { return hasAchievement('minigame1', 33); },
            canClick() { return player.minigame1.points.gt(0); }, 
            onClick() { 
                player.minigame1.points = player.minigame1.points.pow(0.99); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            onHold() { 
                player.minigame1.points = player.minigame1.points.pow(0.99); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        31: {
            display() { return "^0.5"; },
            unlocked() { return hasAchievement('minigame1', 35); },
            canClick() { return player.minigame1.points.gt(0) || player.minigame1.points.eq(-1); },
            onClick() { 
                if (player.minigame1.points.eq(-1)) {
                    player.minigame1.gotImaginary = true; 
                } else {
                    player.minigame1.points = player.minigame1.points.pow(0.5); 
                }
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            onHold() { 
                if (player.minigame1.points.eq(-1)) {
                    player.minigame1.gotImaginary = true; 
                } else {
                    player.minigame1.points = player.minigame1.points.pow(0.5); 
                }
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        32: {
            display() { return "*(-1)"; },
            unlocked() { return hasAchievement('minigame1', 35); },
            canClick() { return true; },
            onClick() { player.minigame1.points = player.minigame1.points.mul(-1); },
            onHold() { player.minigame1.points = player.minigame1.points.mul(-1); },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        33: {
            display() { return "^2"; },
            unlocked() { return hasAchievement('minigame1', 43); },
            canClick() { return player.minigame1.points.gt(0); }, 
            onClick() { 
                player.minigame1.points = player.minigame1.points.pow(2); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            onHold() { 
                player.minigame1.points = player.minigame1.points.pow(2); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        },
        34: {
            display() { return "^(-1)"; },
            unlocked() { return hasAchievement('minigame1', 43); },
            canClick() { return player.minigame1.points.gt(0); }, 
            onClick() { 
                player.minigame1.points = player.minigame1.points.pow(-1); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            onHold() { 
                player.minigame1.points = player.minigame1.points.pow(-1); 
                if (hasMilestone('minigame1', 0)) player.minigame1.credits = player.minigame1.credits.add(1);
            },
            style() { return { "width": "150px", "height": "150px", "font-size": "24px", "color": "#000", "background-color": "#55ddcc", "border-radius": "12px", "cursor": "pointer" }; }
        }
    },
    
    microtabs: {
        main: {
            "运算": {
                content: [
                    "main-display",
                    ["display-text", function() {
                        let p = player.minigame1.points;
                        return `<div style="font-size: 20px; margin-top: 10px;">当前精确数值：<span style="color: #55ddcc; font-weight: bold; font-size: 24px;">${p.toString()}</span></div>`;
                    }],
                    ["display-text", function() {
                        if (hasMilestone('minigame1', 0)) {
                            return `<div style="font-size: 20px; margin-top: 5px;">你有 <h2 style="color: #eee308; display: inline; margin: 0; text-shadow: 0px 0px 5px #eee308;">${format(player.minigame1.credits)}</h2> 小游戏1点数</div>`;
                        }
                        return "";
                    }],
                    ["display-text", "<br>"],
                    ["row", [["clickable", 11], ["clickable", 12], ["clickable", 13], ["clickable", 14], ["clickable", 15]]],
                    ["row", [["clickable", 21], ["clickable", 22], ["clickable", 23], ["clickable", 24], ["clickable", 25]]],
                    ["row", [["clickable", 31], ["clickable", 32], ["clickable", 33], ["clickable", 34]]],
                    ["display-text", "<br><br>"],
                    "achievements"
                ]
            },
            "里程碑和升级": {
                unlocked: () => hasAchievement('minigame1', 44),
                content: [
                    "main-display",
                    ["display-text", function() {
                        let p = player.minigame1.points;
                        return `<div style="font-size: 20px; margin-top: 10px;">当前精确数值：<span style="color: #55ddcc; font-weight: bold; font-size: 24px;">${p.toString()}</span></div>`;
                    }],
                    ["display-text", function() {
                        if (hasMilestone('minigame1', 0)) {
                            return `<div style="font-size: 20px; margin-top: 5px;">你有 <h2 style="color: #eee308; display: inline; margin: 0; text-shadow: 0px 0px 5px #eee308;">${format(player.minigame1.credits)}</h2> 小游戏1点数</div>`;
                        }
                        return "";
                    }],
                    ["display-text", "<br><br>"],
                    "milestones",
                    ["display-text", "<br><br>"],
                    "upgrades"
                ]
            }
        }
    },
    
    tabFormat: [
        ["display-text", function() { return getPointsDisplay() }],
        ["microtabs", "main"]
    ]
})