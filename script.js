// 太阳系演示系统 JavaScript 代码
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const speedControl = document.getElementById('speed');
    const speedValue = document.getElementById('speedValue');
    const planetInfo = document.getElementById('planet-info');
    
    // 获取所有行星元素
    const planets = {
        mercury: document.querySelector('.mercury'),
        venus: document.querySelector('.venus'),
        earth: document.querySelector('.earth'),
        mars: document.querySelector('.mars'),
        jupiter: document.querySelector('.jupiter'),
        saturn: document.querySelector('.saturn'),
        uranus: document.querySelector('.uranus'),
        neptune: document.querySelector('.neptune')
    };
    
    // 行星信息
    const planetData = {
        mercury: {
            name: "水星",
            diameter: "4,879 km",
            distance: "5,790万公里",
            period: "88天",
            info: "水星是太阳系中最小的行星，也是离太阳最近的行星。由于没有大气层，水星表面温差极大。"
        },
        venus: {
            name: "金星",
            diameter: "12,104 km",
            distance: "1亿零8百万公里",
            period: "225天",
            info: "金星是太阳系中最热的行星，拥有浓厚的大气层，主要由二氧化碳组成。"
        },
        earth: {
            name: "地球",
            diameter: "12,756 km",
            distance: "1亿4千9百6十万公里",
            period: "365天",
            info: "我们居住的星球，是目前已知唯一有生命存在的天体，拥有液态水和适宜的大气层。"
        },
        mars: {
            name: "火星",
            diameter: "6,792 km",
            distance: "2亿2千7百9十万公里",
            period: "687天",
            info: "火星被称为红色星球，表面富含氧化铁。科学家认为火星过去可能存在液态水。"
        },
        jupiter: {
            name: "木星",
            diameter: "142,984 km",
            distance: "7亿7千8百3十万公里",
            period: "12年",
            info: "太阳系中最大的行星，是一颗气态巨行星，拥有显著的大红斑风暴。"
        },
        saturn: {
            name: "土星",
            diameter: "120,536 km",
            distance: "14亿2千7百1十万公里",
            period: "29年",
            info: "以其壮观的环系统而闻名，环主要由冰和岩石碎片组成。"
        },
        uranus: {
            name: "天王星",
            diameter: "51,118 km",
            distance: "28亿7千100万公里",
            period: "84年",
            info: "天王星是太阳系中最冷的行星之一，自转轴几乎横躺着，导致极端的季节变化。"
        },
        neptune: {
            name: "海王星",
            diameter: "49,528 km",
            distance: "44亿9千7百万公里",
            period: "165年",
            info: "太阳系中最外层的行星，拥有强烈的风暴和太阳系中最快的风速。"
        }
    };
    
    // 动画控制
    let isPlaying = true;
    let currentSpeed = 1;
    
    // 为每个行星添加点击事件
    Object.keys(planets).forEach(planetName => {
        planets[planetName].addEventListener('click', function() {
            showPlanetInfo(planetName);
        });
    });
    
    // 显示行星信息
    function showPlanetInfo(planetName) {
        const data = planetData[planetName];
        planetInfo.innerHTML = `
            <li><strong>${data.name}</strong></li>
            <li>直径: ${data.diameter}</li>
            <li>与太阳距离: ${data.distance}</li>
            <li>公转周期: ${data.period}</li>
            <li>${data.info}</li>
        `;
    }
    
    // 开始动画
    startBtn.addEventListener('click', function() {
        if (!isPlaying) {
            isPlaying = true;
            updateAnimations();
        }
    });
    
    // 暂停动画
    pauseBtn.addEventListener('click', function() {
        isPlaying = false;
        updateAnimations();
    });
    
    // 重置动画
    resetBtn.addEventListener('click', function() {
        // 通过重新加载页面来重置动画
        location.reload();
    });
    
    // 更新动画速度
    speedControl.addEventListener('input', function() {
        currentSpeed = parseFloat(this.value);
        speedValue.textContent = currentSpeed.toFixed(1) + 'x';
        updateAnimations();
    });
    
    // 更新所有动画
    function updateAnimations() {
        const orbits = document.querySelectorAll('.orbit');
        const moonOrbit = document.querySelector('.moon-orbit');
        
        orbits.forEach(orbit => {
            const computedStyle = window.getComputedStyle(orbit);
            const existingAnimation = computedStyle.animationPlayState;
            
            // 获取原始动画持续时间
            const animationDuration = getOriginalDuration(orbit.className);
            
            if (isPlaying) {
                // 设置动画为运行状态并调整速度
                orbit.style.animationPlayState = 'running';
                orbit.style.animationDuration = (animationDuration / currentSpeed) + 's';
            } else {
                // 暂停动画
                orbit.style.animationPlayState = 'paused';
            }
        });
        
        // 更新月球动画
        if (moonOrbit && isPlaying) {
            moonOrbit.style.animationPlayState = 'running';
            moonOrbit.style.animationDuration = (2 / currentSpeed) + 's';
        } else if (moonOrbit) {
            moonOrbit.style.animationPlayState = 'paused';
        }
    }
    
    // 根据轨道类名获取原始动画持续时间
    function getOriginalDuration(className) {
        if (className.includes('mercury-orbit')) return 4;
        if (className.includes('venus-orbit')) return 10;
        if (className.includes('earth-orbit')) return 16;
        if (className.includes('mars-orbit')) return 30;
        if (className.includes('jupiter-orbit')) return 80;
        if (className.includes('saturn-orbit')) return 120;
        if (className.includes('uranus-orbit')) return 200;
        if (className.includes('neptune-orbit')) return 300;
        return 16; // 默认值
    }
    
    // 初始显示地球信息
    showPlanetInfo('earth');
});