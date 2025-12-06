// Danh sách 30 anh trai (slug, tên, năm sinh)
window.brothers = [
    {slug:'ngo-kien-huy', name:'Ngô Kiến Huy', birth:1988, description:'Ca sĩ, diễn viên, MC nổi tiếng Việt Nam, được mệnh danh là “chàng Bắp” nhờ tính cách vui vẻ, gần gũi. Anh bắt đầu sự nghiệp từ các chương trình ca nhạc và dần trở thành gương mặt quen thuộc trên truyền hình. Ngoài ca hát, Ngô Kiến Huy còn thử sức trong lĩnh vực điện ảnh và làm MC các show giải trí.'},
  {slug:'karik', name:'Karik', birth:1989, description:'apper đình đám của làng nhạc Việt, nổi tiếng với những bản rap tình cảm, lời ca chân thật và cảm xúc. Anh từng giành nhiều giải thưởng và là huấn luyện viên của các chương trình Rap Việt. Phong cách của Karik kết hợp giữa rap hiện đại và rap underground, thu hút cả khán giả trẻ và người yêu rap lâu năm.'},
  {slug:'big-daddy', name:'Big Daddy', birth:1991, description:'Rapper, là chồng của ca sĩ Emily. Anh nổi bật với dòng nhạc hip-hop pha R&B, gắn liền với những bản hit đình đám của đầu thập niên 2010. Big Daddy cũng thử sức trong vai trò nhà sản xuất và góp phần thúc đẩy nền nhạc rap Việt Nam phát triển.'},
  {slug:'vu-cat-tuong', name:'Vũ Cát Tường', birth:1992, description:'Ca sĩ, nhạc sĩ, nhà sản xuất âm nhạc, nổi bật với giọng hát đặc trưng và khả năng tự sáng tác. Tường từng nhiều lần nhận giải thưởng âm nhạc lớn và được đánh giá cao về sự sáng tạo. Âm nhạc của cô đa dạng từ ballad, pop đến R&B, mang đậm dấu ấn cá nhân và thông điệp tích cực.'},
  {slug:'b-ray', name:'B Ray', birth:1993, description:'Rapper trẻ, cá tính mạnh mẽ, hoạt động trong giới underground và mainstream. Anh nổi bật với những bản rap tự sự, thẳng thắn phản ánh đời sống và xã hội. B Ray còn tham gia nhiều dự án kết hợp với các ca sĩ khác, tạo nên những bản hit trẻ trung, sôi động.'},
  {slug:'pham-dinh-thai-ngan', name:'Phạm Đình Thái Ngân', birth:1993, description:'Ca sĩ/nhạc sĩ tham gia nhiều dự án âm nhạc trẻ, phong cách đa dạng. Ngân thường kết hợp giữa pop, R&B và hip-hop, tạo nên những sản phẩm gần gũi với giới trẻ. Dù ít xuất hiện trên truyền hình, anh vẫn được cộng đồng mạng và fan nhạc trẻ quan tâm.'},
  {slug:'bui-duy-ngoc', name:'Bùi Duy Ngọc', birth:1993, description:'thầy dạy hát, nuôi mèo'},
  {slug:'lohan', name:'Lohan', birth:1994, description:'giỏi về chuẩn bị trang phục, concept'},
  {slug:'nham-phuong-nam', name:'Nhâm Phương Nam', birth:1994, description:'đẹp trai, hài hước, hay livestream trên tiktok'},
  {slug:'cody-nam-vo', name:'Cody Nam Võ', birth:1996, description:'nhảy đẹp, giống hieuthuhai'},
  {slug:'vuong-binh', name:'Vương Bình', birth:1996, description:'đẹp trai'},
  {slug:'phuc-du', name:'Phúc Du', birth:1996, description:'rapper nghiêm túc'},
  {slug:'hustlang-robber', name:'HUSTLANG Robber', birth:1996, description:'rapper hài hước lắm mồm'},
  {slug:'hai-nam', name:'Hải Nam', birth:1996, description:'diễn viên đẹp trai, người yêu Jun Vũ'},
  {slug:'otis', name:'Otis', birth:1997, description:'đẹp trai'},
  {slug:'ogenus', name:'OgeNus', birth:1997, description:'rapper, ca sĩ, sáng tác rất hay, người yêu Tiktoker Ciin'},
  {slug:'jey-b', name:'Jey B', birth:1997, description:'đẹp trai hát hay'},
  {slug:'khoi-vu', name:'Khoi Vu', birth:1998, description:'rất giỏi sáng tác, du học đức'},
  {slug:'gill', name:'GILL', birth:1999, description:'Rapper trẻ, nổi bật với nhạc hiện đại, trap và R&B. Anh thường kết hợp phong cách chill, tự sự và năng lượng tươi mới. GILL được cộng đồng nhạc trẻ chú ý nhờ cách kể chuyện bằng âm nhạc và sự đa dạng trong sáng tác.'},
  {slug:'rio', name:'Rio', birth:1999, description:'chồng 52hz'},
  {slug:'buitruonglinh', name:'Buitruonglinh', birth:1999, description:'nhiều hit, sáng tác hay, lead team tốt'},
  {slug:'mason-nguyen', name:'Mason Nguyễn', birth:2000, description:'rapper tốt bụng, nhiều hit'},
  {slug:'congb', name:'CONGB', birth:2000, description:'thực tập sinh hàn quốc đẹp trai và rất tài năng'},
  {slug:'dillan-hoang-phan', name:'Dillan Hoàng Phan', birth:2000, description:'người lai'},
  {slug:'negav', name:'Negav', birth:2001, description:'quán quân atsh, bạn thân hieuthuhai'},
  {slug:'son-k', name:'Sơn.K', birth:2001, description:'đẹp trai, siêu đẹp trai, cười rất đẹp'},
  {slug:'tez', name:'TEZ', birth:2001, description:'gang gang hài hước'},
  {slug:'ryn-lee', name:'Ryn Lee', birth:2003, description:'rụt rè'},
  {slug:'jaysonlei', name:'Jaysonlei', birth:2003, description:'đẹp trai, hát hay, allrounder'},
  {slug:'do-nam-son', name:'Đỗ Nam Sơn', birth:2007, description:'thực tập sinh hàn quốc, em út'}
];

// localStorage keys
const VOTES_KEY = 'sayhi_votes';
const USER_VOTE_KEY = 'sayhi_user_votes';
const MESSAGES_KEY = 'sayhi_messages';

// helpers
function readJSON(key, fallback){
  try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch(e){ return fallback; }
}
function writeJSON(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

// Render grid of brothers
window.renderBrothersGrid = function(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = '';
  brothers.forEach(b=>{
    const card = document.createElement('div');
    card.className = 'card';
    const img = document.createElement('img');
    img.src = `assets/images/avatars/${b.slug}.jpg`;
    img.alt = b.name;
    img.onerror = ()=>{ img.src = `https://via.placeholder.com/150?text=${encodeURIComponent(b.name)}` };
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = b.name;
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = b.birth;
    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(meta);
    card.addEventListener('click', ()=> openDetail(b));
    container.appendChild(card);
  });
};


// Modal detail
function openDetail(b){
  const modal = document.getElementById('detailModal');
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
      <img src='assets/images/avatars/${b.slug}.jpg' style='width:200px;height:200px;border-radius:12px;object-fit:cover' onerror="this.src='https://via.placeholder.com/200?text=Avatar'">
      <div style="flex:1;min-width:200px">
        <h3 style="margin:0 0 8px 0">${b.name}</h3>
        <p style="margin:0 0 6px 0"><strong>Năm sinh:</strong> ${b.birth}</p>
        <p style="margin:0;color: #445"> ${b.description || 'Anh trai năng động, biểu diễn đa dạng và thân thiện với fan.'}</p>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
}


// Ranking logic
window.initRanking = function(){
  const categorySelect = document.getElementById('categorySelect');
  if(!categorySelect) return;
  categorySelect.addEventListener('change', ()=> renderRanking(categorySelect.value));
  // ensure votes storage exists
  ensureVotes();
  renderRanking(categorySelect.value);
};

function ensureVotes(){
  let votes = readJSON(VOTES_KEY, null);
  if(!votes){
    votes = {};
    ['favorite','leader','performer','visual','vocal'].forEach(c=>{
      votes[c] = {};
      brothers.forEach(b=> votes[c][b.slug] = 0);
    });
    writeJSON(VOTES_KEY, votes);
  }
  return votes;
}

function renderRanking(category){
  const votes = ensureVotes();
  const categoryData = votes[category] || {};

  // Mảng tất cả anh trai với votes
  const arr = brothers.map(b => ({
    slug: b.slug,
    count: categoryData[b.slug] || 0
  }))
  .sort((a,b)=>b.count - a.count); // Sắp xếp giảm dần

  // --- TOP 3 PODIUM ---
  const top3Cont = document.getElementById('top3');
  if(top3Cont){
    top3Cont.innerHTML = '';
    const podium = document.createElement('div');
    podium.className = "podium";

    const top3 = arr.slice(0,3);
    const order = [1,0,2]; // Nhì - Nhất - Ba

    order.forEach(pos=>{
      const item = top3[pos];
      if(!item) return;
      const b = brothers.find(x=>x.slug===item.slug);
      const idx = pos;
      const medalColor = idx===0 ? '#FFD700' :
                         idx===1 ? '#C0C0C0' :
                         '#CD7F32';
      const glow = idx===0 ? 'box-shadow:0 0 22px rgba(255,215,0,0.85);' : '';
      const block = document.createElement('div');
      block.className = "podium-item rank-" + (idx+1);
      block.innerHTML = `
        <div class="podium-badge" style="background:${medalColor}">${idx+1}</div>
        <img class="podium-img"
             src="assets/images/avatars/${b.slug}.jpg"
             onerror="this.src='https://via.placeholder.com/150?text=Avatar'"
             style="${glow}">
        <div class="name">${b.name}</div>
        <div class="vote-count">${item.count} votes</div>
        <button class="btn" onclick="vote('${category}','${b.slug}')">Vote</button>
      `;
      podium.appendChild(block);
    });
    top3Cont.appendChild(podium);
  }

  // --- BẢNG XẾP HẠNG --- (hiện tất cả)
  const table = document.getElementById('rankingTable');
  if(table){
    table.innerHTML = '<table><thead><tr><th>#</th><th>Name</th><th>Votes</th><th>Action</th></tr></thead><tbody>' +
      arr.map((d,i)=>{
        const b = brothers.find(x=>x.slug===d.slug);
        return `<tr>
                  <td>${i+1}</td>
                  <td>${b.name}</td>
                  <td>${d.count}</td>
                  <td><button class="btn" onclick="vote('${category}','${d.slug}')">Vote</button></td>
                </tr>`;
      }).join('') +
      '</tbody></table>';
  }
}



// Vote (1 lần mỗi user/browser cho mỗi hạng mục)
window.vote = function(category, slug){
  const userVotes = readJSON(USER_VOTE_KEY, {});
  userVotes[category] = userVotes[category] || [];
  if(userVotes[category].includes(slug)){
    alert('Bạn đã vote cho người này trong hạng mục này rồi.');
    return;
  }
  userVotes[category].push(slug);
  writeJSON(USER_VOTE_KEY, userVotes);

  const votes = ensureVotes();
  votes[category][slug] = (votes[category][slug]||0) + 1;
  writeJSON(VOTES_KEY, votes);

  renderRanking(category);
};

// Watch page
window.initWatch = function(){
  // tạm thời hardcode 13 tập với cùng video id (đổi youtubeId thật khi có)
  const episodes = [
    {id:1, title:'Tập 1', youtubeId:'5X8_IxZo8w8?si=_qZKKI95bsCYwkts'},
    {id:2, title:'Tập 2', youtubeId:'v8WCvNSPSa0?si=inOdiDeHvqb4G2wB'},
    {id:3, title:'Tập 3', youtubeId:'alsFPwMJGOI?si=Igz99NQ3txROBgjv'},
    {id:4, title:'Tập 4', youtubeId:'U_KeF48W4qE?si=8yyJkd84oUdHDZTD'},
    {id:5, title:'Tập 5', youtubeId:'DXNSmHHkARY?si=GrkIt5kncoxQvjvn'},
    {id:6, title:'Tập 6', youtubeId:'DXNSmHHkARY?si=GeFJesDr0gmpZjzp'},
    {id:7, title:'Tập 7', youtubeId:'TH_z2nHyct4?si=68isNwM-vpfTp2Ze'},
    {id:8, title:'Tập 8', youtubeId:'Xdqdt6eobbk?si=P_NZTrnaZA0iPo2t'},
    {id:9, title:'Tập 9', youtubeId:'zjYcqzWbNJE?si=LttsbtBvqoeF0t-Q'},
    {id:10, title:'Tập 10', youtubeId:'DkPgUmAKEgY?si=QDOmhmQxZuur0Iy3'},
    {id:11, title:'Tập 11', youtubeId:'JLE79Jh5e2U?si=Ll0Kxcu60TDYxzyL'},
    {id:12, title:'Tập 12', youtubeId:'bk-lKnwLztc?si=OEcFHG-OANruPALj'},
    {id:13, title:'Tập 13', youtubeId:'e6EPRUnbogw?si=A_zwKR3RJGX-9OCM'}
  ];
  const epList = document.getElementById('episodesList');
  if(!epList) return;
  epList.innerHTML = episodes.map(ep=>`<div class="ep" onclick="playEp('${ep.youtubeId}')">${ep.title}</div>`).join('');
  playEp(episodes[0].youtubeId);
};

window.playEp = function(yid){
  const player = document.getElementById('player');
  if(!player) return;
  player.src = `https://www.youtube.com/embed/${yid}`;
};

// Messages
window.initMessages = function(){
  const select = document.getElementById('messageTo');
  if(!select) return;
  select.innerHTML = '<option value="all">Gửi tới: Tất cả anh trai</option>' + brothers.map(b=>`<option value="${b.slug}">${b.name}</option>`).join('');
  document.getElementById('sendMessage').onclick = sendMessage;
  renderMessages();
};

function sendMessage(){
  const text = document.getElementById('messageText').value.trim();
  const to = document.getElementById('messageTo').value;
  if(!text){ alert('Viết lời nhắn trước khi gửi'); return; }
  const messages = readJSON(MESSAGES_KEY, []);
  messages.unshift({id:Date.now(), to, text, createdAt:new Date().toISOString()});
  writeJSON(MESSAGES_KEY, messages);
  document.getElementById('messageText').value = '';
  renderMessages();
}

function renderMessages(filterTo){
  const messages = readJSON(MESSAGES_KEY, []);
  const list = document.getElementById('messagesList');
  if(!list) return;
  const filtered = filterTo ? messages.filter(m=>m.to===filterTo) : messages;
  list.innerHTML = filtered.map(m=>{
    const toName = m.to === 'all' ? 'Tất cả' : (brothers.find(b=>b.slug===m.to)||{}).name || m.to;
    return `<div class="msg" style="background:#fff;padding:10px;border-radius:8px;margin-bottom:8px;box-shadow:0 6px 14px rgba(3,10,30,0.04)"><strong>${escapeHtml(toName)}</strong> <small style="color:var(--muted);margin-left:6px">${new Date(m.createdAt).toLocaleString()}</small><div style="margin-top:6px">${escapeHtml(m.text)}</div></div>`;
  }).join('');
}

function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c])); }
