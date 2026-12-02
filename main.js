const aboutMe = document.getElementById('aboutme');
let aboutMeShown = false;

function toggleShowMoreAboutMe() {
    aboutMeShown = !aboutMeShown;

    if (aboutMeShown)
        aboutMe.style.top = "50%";
    else
        aboutMe.style.top = "-40%";
}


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


fetch('/hfrsworks/res/desc.txt')
    .then((r) => {
        if (!r.ok)
            throw new Error(`HTTP error. Status: ${r.status}`);

        return r.text();
    })
    .then((text) => {
        const profileDesc = document.getElementById('profile-description');
        profileDesc.innerHTML = text;
    })
    .catch((e) => {
        console.error('Failed to fetch file:', e);
    });

fetch('/hfrsworks/res/aboutme.txt')
    .then((r) => {
        if (!r.ok)
            throw new Error(`HTTP error. Status: ${r.status}`);

        return r.text();
    })
    .then((text) => {
        const aboutMeContents = document.getElementById('aboutme-contentcont');
        aboutMeContents.innerHTML = text;
    })
    .catch((e) => {
        console.error('Failed to fetch file:', e);
    });