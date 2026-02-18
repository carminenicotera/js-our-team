const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

const rowEl = document.querySelector('section.team .row')
let cols = '';
for (let i = 0; i < teamMembers.length; i++) {
  const memberTeam = teamMembers[i];
  console.log(memberTeam);
  const { name, role, email, img } = memberTeam;
  const markup = `<div class="col">
                <div class="card rounded-0 border-0 bg-white">
                  <img class="card-img" src="${img}" alt="">
                  <div class="card-body">
                    <h2 class="class-title">${name}</h2>
                    <div class="role">${role}</div>
                    <div class="email">${email}</div>
                  </div>
                </div>
              </div>
  `
  console.log(markup);
  
  cols += markup;
}
rowEl.innerHTML = cols;