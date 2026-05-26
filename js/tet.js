
// =========================
// TWITCH CONFIG
// =========================

const CLIENT_ID = "yuppie_vt_";
const ACCESS_TOKEN = "0txatjfwqmd8fjk6v0n1z9w48zeico";

const TWITCH_LOGIN = "yuppie_vt_";

// =========================
// LOAD TWITCH DATA
// =========================

async function loadTwitchData() {

  try {

    // Получаем пользователя

    const userResponse = await fetch(
      `https://api.twitch.tv/helix/users?login=${yuppie_vt_}`,
      {
        headers:{
          "Client-ID": CLIENT_ID,
          "Authorization": `Bearer ${ACCESS_TOKEN}`
        }
      }
    );

    const userData = await userResponse.json();

    const user = userData.data[0];

    const userId = user.id;

      // =========================
      // AVATAR
      // =========================

    document.getElementById("avatarImage").src =
      user.profile_image_url;

      // =========================
      // FOLLOWERS
      // =========================

    const followResponse = await fetch(
      `https://api.twitch.tv/helix/channels/followers?broadcaster_id=${yuppie_vt_}`,
      {
        headers:{
          "Client-ID": CLIENT_ID,
          "Authorization": `Bearer ${ACCESS_TOKEN}`
        }
      }
    );

    const followData = await followResponse.json();

    document.getElementById("followersCount").innerText =
      followData.total.toLocaleString();

      // =========================
      // LIVE STATUS
      // =========================

    const streamResponse = await fetch(
      `https://api.twitch.tv/helix/streams?user_login=${}`,
      {
        headers:{
          "Client-ID": CLIENT_ID,
          "Authorization": `Bearer ${ACCESS_TOKEN}`
        }
      }
    );

    const streamData = await streamResponse.json();

    const liveStatus = document.getElementById("liveStatus");

    // ONLINE

    if(streamData.data.length > 0){

      const stream = streamData.data[0];

      liveStatus.innerHTML = `
        <div class="dot"></div>
        LIVE NOW • ${stream.viewer_count} viewers
      `;

      document.getElementById("viewerCount").innerText =
        stream.viewer_count.toLocaleString();

    }

      // OFFLINE

    else{

      liveStatus.innerHTML = `
        <div class="dot" style="background:gray;box-shadow:none;"></div>
        OFFLINE
      `;

      document.getElementById("viewerCount").innerText = "0";

    }

  }

  catch(error){

    console.error("TWITCH API ERROR:", error);

    document.getElementById("followersCount").innerText = "Error";

  }

}

loadTwitchData();

  // Обновление каждые 30 секунд

setInterval(loadTwitchData, 30000);