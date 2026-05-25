// 主题切换列表
const themeList = ['theme-spring','theme-summer','theme-autumn','theme-winter','theme-dark'];
// 切换主题并反馈提示
function setTheme(themeName){
    const root = document.documentElement;
    themeList.forEach(t=>root.classList.remove(t));
    root.classList.add(themeName);
    localStorage.setItem("siteTheme",themeName);
    let tipText = "";
    switch(themeName){
        case 'theme-spring':tipText="🌿 清新春日主题切换成功";break;
        case 'theme-summer':tipText="☀️ 活力夏日主题切换成功";break;
        case 'theme-autumn':tipText="🍂 雅致秋日主题切换成功";break;
        case 'theme-winter':tipText="❄️ 静谧冬日主题切换成功";break;
        case 'theme-dark':tipText="🌙 深邃暗夜主题切换成功";break;
    }
    showToast(tipText);
}

// 全局弹窗提示函数
function showToast(message) {
    let toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(()=>toast.classList.add("show"),100);
    setTimeout(()=>{
        toast.classList.remove("show");
        setTimeout(()=>document.body.removeChild(toast),500);
    },3000);
}

// 手机号校验
function checkPhone(phoneId, errId) {
    let phone = document.getElementById(phoneId).value;
    let tip = document.getElementById(errId);
    let reg = /^1[3-9]\d{9}$/;
    if (!reg.test(phone)) {
        tip.style.display = "block";
        tip.innerText = "❌ 请输入合法11位手机号码";
        return false;
    }
    tip.style.display = "none";
    return true;
}

// 留言提交反馈
function submitMessage(){
    if(!checkPhone("msg-phone","msg-phoneErr")) return false;
    showToast("✅ 留言提交完成，工作人员将尽快查看回复");
    document.querySelector(".msg-form").reset();
    return false;
}

// 返回顶部反馈
function backToTop() {
    window.scrollTo({top:0,behavior:"smooth"});
    showToast("🔝 已快速返回页面顶部");
}

// 滚动监听
window.addEventListener("scroll",function(){
    let btn = document.getElementById("backToTop");
    btn.style.display = window.scrollY>300?"flex":"none";
});

// 节气查询反馈
function searchTerm(){
    let val = document.getElementById("termSearch").value.trim();
    if(!val){showToast("⚠️ 请输入节气名称再查询");return;}
    let cards = document.querySelectorAll(".term-card");
    let find = false;
    cards.forEach(card=>{
        let name = card.querySelector("h4").innerText.split(" ")[0];
        if(name.includes(val)){
            card.scrollIntoView({behavior:"smooth",block:"center"});
            card.style.border="2px solid var(--sub)";
            find=true;
            setTimeout(()=>card.style.border="",3000);
        }
    });
    find?showToast(`✅ 成功检索到${val}节气详情`):showToast(`❌ 未查询到对应节气信息`);
}

// 获取实时当前节气
function getCurrentSolarTerm(){
    const terms = [
        {name:"小寒",start:[1,5],end:[1,20]},{name:"大寒",start:[1,20],end:[2,4]},
        {name:"立春",start:[2,4],end:[2,19]},{name:"雨水",start:[2,19],end:[3,6]},
        {name:"惊蛰",start:[3,6],end:[3,21]},{name:"春分",start:[3,21],end:[4,5]},
        {name:"清明",start:[4,5],end:[4,20]},{name:"谷雨",start:[4,20],end:[5,6]},
        {name:"立夏",start:[5,6],end:[5,21]},{name:"小满",start:[5,21],end:[6,6]},
        {name:"芒种",start:[6,6],end:[6,22]},{name:"夏至",start:[6,22],end:[7,7]},
        {name:"小暑",start:[7,7],end:[7,23]},{name:"大暑",start:[7,23],end:[8,8]},
        {name:"立秋",start:[8,8],end:[8,23]},{name:"处暑",start:[8,23],end:[9,8]},
        {name:"白露",start:[9,8],end:[9,23]},{name:"秋分",start:[9,23],end:[10,8]},
        {name:"寒露",start:[10,8],end:[10,24]},{name:"霜降",start:[10,24],end:[11,8]},
        {name:"立冬",start:[11,8],end:[11,23]},{name:"小雪",start:[11,23],end:[12,7]},
        {name:"大雪",start:[12,7],end:[12,22]},{name:"冬至",start:[12,22],end:[1,5]}
    ];
    let now = new Date(),m=now.getMonth()+1,d=now.getDate();
    for(let t of terms){
        let [sm,sd]=t.start,[em,ed]=t.end;
        if((m>sm||(m===sm&&d>=sd))&&(m<em||(m===em&&d<ed))){
            document.getElementById("currentTerm").innerText = t.name;
            return;
        }
    }
    document.getElementById("currentTerm").innerText="冬至";
}

// 页面加载读取主题+搜索回车触发
window.addEventListener("DOMContentLoaded",function(){
    let saveTheme = localStorage.getItem("siteTheme")||"theme-spring";
    document.documentElement.classList.add(saveTheme);
    let searchInp = document.getElementById("termSearch");
    if(searchInp) searchInp.addEventListener("keypress",e=>e.key==="Enter"&&searchTerm());
});