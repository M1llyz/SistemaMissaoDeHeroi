// Classe que representa uma tarefa/missão no RPG
class Mission {
  constructor(title, difficulty) {
    this.title = title;
    this.difficulty = difficulty;
    this.completed = false;
  }

  complete() {
    this.completed = true;
  }
}

// Função pra criar herói com os dados iniciais
function createHero(name, type) {
  return {
    name,
    type,
    xp: 0,
    missions: []
  };
}

// Função pra adicionar uma missão a um herói
function addMissionToHero(hero, mission) {
  hero.missions.push(mission);
}

// Função que calcula o XP total baseado nas missões completadas
function calculateXP(hero) {
  let xpGained = 0;
  for (let mission of hero.missions) {
    if (mission.completed) {
      xpGained += mission.difficulty * 100;
    }
  }
  hero.xp += xpGained;
}

// Função pra classificar o nível do herói
function getHeroLevel(xp) {
  if (xp <= 1000) return "Bronze";
  else if (xp <= 3000) return "Prata";
  else if (xp <= 5000) return "Ouro";
  else return "Diamante";
}

// DOM interatividade
let hero = null;

document.getElementById("createHeroBtn").addEventListener("click", () => {
  const name = document.getElementById("heroName").value.trim();
  const type = document.getElementById("heroType").value.trim();

  if (name && type) {
    hero = createHero(name, type);
    document.getElementById("heroStatus").textContent = `Herói ${name} criado! Vamos adicionar missões.`;
  } else {
    alert("Preencha o nome e a classe do herói.");
  }
});

document.getElementById("addMissionBtn").addEventListener("click", () => {
  if (!hero) {
    alert("Crie um herói primeiro!");
    return;
  }

  const title = document.getElementById("missionTitle").value.trim();
  const difficulty = parseInt(document.getElementById("missionDifficulty").value);

  if (title && difficulty >= 1 && difficulty <= 5) {
    const mission = new Mission(title, difficulty);
    addMissionToHero(hero, mission);
    renderMissions();
  } else {
    alert("Preencha corretamente o título e dificuldade da missão (1 a 5).");
  }
});

function renderMissions() {
  const list = document.getElementById("missionsList");
  list.innerHTML = "";

  hero.missions.forEach((mission, index) => {
    const li = document.createElement("li");
    li.textContent = `${mission.title} (Dificuldade: ${mission.difficulty})`;

    const btn = document.createElement("button");
    btn.textContent = mission.completed ? "✅ Completa" : "Concluir";
    btn.disabled = mission.completed;
    btn.addEventListener("click", () => {
      mission.complete();
      renderMissions();
    });

    li.appendChild(btn);
    list.appendChild(li);
  });
}

document.getElementById("calculateXPBtn").addEventListener("click", () => {
  if (!hero) {
    alert("Crie um herói primeiro!");
    return;
  }

  calculateXP(hero);
  const level = getHeroLevel(hero.xp);

  document.getElementById("heroStatus").textContent = 
    `🛡️ Herói ${hero.name} (${hero.type}) tem ${hero.xp} XP e está no nível ${level}.`;
});