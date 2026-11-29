const mainContent = document.getElementById('maincontent');
let previousContent = null;
let previousNavPanelOption = null;


function changeMainContent(contentId) {
    const content = document.getElementById(contentId);
    if (content === previousContent)
        return;

    const option = document.getElementById('navpanel-option-' + contentId);

    content.removeAttribute('hidden');
    option.setAttribute('chosen', '');

    if (previousContent)
        previousContent.setAttribute('hidden', '');
    
    if (previousNavPanelOption)
        previousNavPanelOption.removeAttribute('chosen');

    previousContent = content;
    previousNavPanelOption = option;
}

changeMainContent('home');