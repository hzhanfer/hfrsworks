const navPanelbtn = document.getElementById('navpanel-btn');
const navPanel = document.getElementById('navpanel');
let navPanelShown = false;

navPanelbtn.addEventListener('click', () => {
    navPanelShown = !navPanelShown;

    if (navPanelShown)
        navPanel.style.left = '0';
    else
        navPanel.style.left = '-266px';
});


const utilityPanelBtn = document.getElementById('utilitypanel-btn');
const utilityPanel = document.getElementById('utilitypanel');
let utilityPanelShown = false;

utilityPanelBtn.addEventListener('click', () => {
    utilityPanelShown = !utilityPanelShown;

    if (utilityPanelShown)
        utilityPanel.style.right = '0';
    else
        utilityPanel.style.right = '-266px';
});

