// গান সেভ করার ফাংশন
function saveSong() {
    let title = document.getElementById('title').value;
    let lyrics = document.getElementById('lyrics').value;
    if (!title) return alert("দয়া করে শিরোনাম দিন!");
    
    let songs = JSON.parse(localStorage.getItem('nipponSongs') || '[]');
    songs.push({ title, lyrics });
    localStorage.setItem('nipponSongs', JSON.stringify(songs));
    
    document.getElementById('title').value = "";
    document.getElementById('lyrics').value = "";
    loadSongs();
}

// গান লোড করার ফাংশন (ডিলিট বাটনসহ)
function loadSongs() {
    let songs = JSON.parse(localStorage.getItem('nipponSongs') || '[]');
    let list = document.getElementById('songList');
    list.innerHTML = "";
    
    songs.forEach((s, index) => {
        list.innerHTML += `
            <div class="song-card">
                <h3>${s.title}</h3>
                <p>${s.lyrics}</p>
                <button onclick="deleteSong(${index})" style="background:#ff4d4d; color:white; border:none; padding:8px 12px; border-radius:5px; cursor:pointer; margin-top:10px;">মুছে ফেলুন</button>
            </div>`;
    });
}

// নির্দিষ্ট গান ডিলিট করার ফাংশন
function deleteSong(index) {
    if(confirm("আপনি কি নিশ্চিত এই গানটি মুছে ফেলতে চান?")) {
        let songs = JSON.parse(localStorage.getItem('nipponSongs') || '[]');
        songs.splice(index, 1);
        localStorage.setItem('nipponSongs', JSON.stringify(songs));
        loadSongs();
    }
}

// ডাটা এক্সপোর্ট (ব্যাকআপ) ফাংশন
function exportSongs() {
    let songs = localStorage.getItem('nipponSongs');
    if(!songs || songs === "[]") return alert("সংরক্ষণ করার মতো কোনো গান নেই!");
    
    let blob = new Blob([songs], {type: "application/json"});
    let anchor = document.createElement("a");
    anchor.download = "nippon_backup.json";
    anchor.href = window.URL.createObjectURL(blob);
    anchor.click();
}

// গান সার্চ করার ফাংশন
function searchSongs() {
    let val = document.getElementById('search').value.toLowerCase();
    let cards = document.getElementsByClassName('song-card');
    for(let c of cards) {
        let title = c.getElementsByTagName("h3")[0].innerText.toLowerCase();
        c.style.display = title.includes(val) ? "" : "none";
    }
}

// পেজ লোড হওয়ার সাথে সাথে গানগুলো দেখাবে
loadSongs();