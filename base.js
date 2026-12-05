const underMaintainance = false;
const maintainanceTitle = 'Work in Progress';
const maintainanceMsg = 'This website is still not finished...';


if (underMaintainance) {
    const cont = document.createElement('div');
    cont.style.position = 'absolute';
    cont.style.width = '100%';
    cont.style.height = '100%';
    cont.style.padding = '40px';
    cont.style.backgroundColor = '#ffe600';
    cont.style.display = 'flex';
    cont.style.flexDirection = 'column';
    cont.style.gap = '5px';
    cont.style.alignItems = 'center';
    cont.style.justifyContent = 'center';

    const maintainanceText = document.createElement('p');
    maintainanceText.innerHTML = `
<i class="semi-transparent" style="color: #000">Under Maintainance:</i><br>
<b style="font-size: 36px; color: #000;">${maintainanceTitle}</b><br>
<p style="font-size: 21px; color: #000;">${maintainanceMsg}</p>
    `;
    maintainanceText.style.color = '#000';
    maintainanceText.style.textAlign = 'center';

    cont.appendChild(maintainanceText);

    document.body.appendChild(cont);
}