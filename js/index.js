const LASTEDITED = "12/5/26";
const lastEditedFooter = document.getElementById("lud");
lastEditedFooter.textContent = `last updated: ${LASTEDITED}`;

// Discord stuff
const CHUNGUSMEID = '1296462287007121418';

fetch(`https://api.lanyard.rest/v1/users/${CHUNGUSMEID}`)
    .then(r => r.json())
    .then(d => {
        const data = d.data;

        const pfp = document.getElementById('discord-pfp');
        pfp.src = `https://cdn.discordapp.com/avatars/${data.discord_user.id}/${data.discord_user.avatar}.png`;

        const nameEl = document.getElementById('discord-name');
        nameEl.textContent = data.discord_user.username + " says..";

        const customStatus = data.activities?.find(a => a.type === 4);
        const emojiEl = document.getElementById('discord-status-emoji');

        if (customStatus) {
            emojiEl.textContent = (customStatus.emoji?.name ?? '') + (customStatus.state ?? '');
            emojiEl.setAttribute('title', (customStatus.emoji?.name ?? '') + (customStatus.state ?? ''));
            if (emojiEl.offsetWidth > 250) {
                emojiEl.classList.add('scroll');
            } else {
                emojiEl.style.alignSelf = 'flex-end';
            }
        } else {
            emojiEl.textContent = '';
        }
    })
    .catch(e => console.error(e));

// THX @5quirre1

const homeButton = document.querySelector(".home");
const stuffButton = document.querySelector(".stuff");
const blogsButton = document.querySelector(".blog");

if (window.innerWidth <= 500) {
    homeButton.style.fontFamily = 'Helvetica Icon';
    homeButton.textContent = "";

    stuffButton.style.fontFamily = 'Helvetica Icon';
    stuffButton.textContent = "";

    blogsButton.style.fontFamily = 'Helvetica Icon';
    blogsButton.textContent = "";
}

function copy() {
    const ptext = document.getElementById("addrecommend");
    navigator.clipboard.writeText(`<a href="https://nameswastaken.github.io/website"><img src="https://github.com/nameswastaken/website/blob/f16c6cc87f27ced6c47480700278a4bed633abd5/icns/pa.png?raw=true"></a>`);
    ptext.textContent = "Or add mine! (copied!)";
}

let warningtext = document.getElementById("warningtext");
let warning = document.querySelector(".warning");


// use this to set warnings 
warningtext.textContent = "Fascism Sucks! Tell your neighbors!";

if (warningtext.textContent == "") {
    warning.style.display = "none";
}
