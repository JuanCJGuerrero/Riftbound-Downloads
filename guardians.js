const heroes=[
 {
  "id": "sentinel",
  "name": [
   "Sentinela",
   "Sentinel"
  ],
  "role": [
   "Vanguarda",
   "Vanguard"
  ],
  "bio": [
   "Golpes amplos de escudo. A postura defensiva absorve impactos e devolve a força acumulada.",
   "Sweep enemies with your shield. Defensive stance absorbs blows and unleashes the stored force."
  ],
  "ult": [
   "Égide de Jade",
   "Jade Aegis"
  ],
  "power": [
   "Onda de choque e proteção para aliados próximos.",
   "Release a shockwave and shield nearby allies."
  ],
  "place": [
   "Muralhas de Jade",
   "Jade Ramparts"
  ]
 },
 {
  "id": "pyromancer",
  "name": [
   "Piromante",
   "Pyromancer"
  ],
  "role": [
   "Artilharia",
   "Artillery"
  ],
  "bio": [
   "Explode brasas à distância. A habilidade descarrega todo o calor acumulado em volta do personagem.",
   "Detonate embers at range. Your skill releases all stored heat around you."
  ],
  "ult": [
   "Sol Cadente",
   "Falling Sun"
  ],
  "power": [
   "Um sol explode sobre o alvo e deixa fogo no chão.",
   "A sun explodes over the target, setting the ground ablaze."
  ],
  "place": [
   "Caldeira Solar",
   "Solar Caldera"
  ]
 },
 {
  "id": "necromancer",
  "name": [
   "Necromante",
   "Necromancer"
  ],
  "role": [
   "Invocador",
   "Summoner"
  ],
  "bio": [
   "Ceifa almas com descargas sombrias. Gaste almas para invocar esqueletos que caçam por você.",
   "Harvest souls with dark blasts. Spend souls to summon skeletons that hunt for you."
  ],
  "ult": [
   "Legião da Cripta",
   "Crypt Legion"
  ],
  "power": [
   "Ergue seis esqueletos e amaldiçoa a horda.",
   "Raise six skeletons and curse the horde."
  ],
  "place": [
   "Cripta das Almas",
   "Crypt of Souls"
  ]
 },
 {
  "id": "specter",
  "name": [
   "Espectro",
   "Specter"
  ],
  "role": [
   "Assassino",
   "Assassin"
  ],
  "bio": [
   "Abates formam combos que ampliam o dano. Crie um eco que repete golpes próximos.",
   "Chain kills to increase damage. Summon an echo that repeats nearby strikes."
  ],
  "ult": [
   "Dança do Vazio",
   "Void Dance"
  ],
  "power": [
   "Salta entre vítimas sem deixar o ponto de partida.",
   "Leap between foes and return to your starting point."
  ],
  "place": [
   "Portal do Crepúsculo",
   "Twilight Gate"
  ]
 },
 {
  "id": "engineer",
  "name": [
   "Engenheiro",
   "Engineer"
  ],
  "role": [
   "Especialista",
   "Specialist"
  ],
  "bio": [
   "Recolha sucata com os cristais. Use-a para montar torretas temporárias.",
   "Collect scrap alongside crystals. Spend it to build temporary turrets."
  ],
  "ult": [
   "Cerco Orbital",
   "Orbital Siege"
  ],
  "power": [
   "Três canhões bombardeiam os inimigos próximos.",
   "Three cannons bombard nearby foes."
  ],
  "place": [
   "Fundição de Cobre",
   "Copper Foundry"
  ]
 },
 {
  "id": "oracle",
  "name": [
   "Oráculo",
   "Oracle"
  ],
  "role": [
   "Suporte",
   "Support"
  ],
  "bio": [
   "Golpes sagrados acumulam espírito. Consuma-o para curar e proteger aliados numa bênção.",
   "Holy strikes build spirit. Spend it to bless, heal and shield allies."
  ],
  "ult": [
   "Aurora Divina",
   "Divine Dawn"
  ],
  "power": [
   "Restaura a equipe e reanima aliados próximos.",
   "Heal the team and revive nearby allies."
  ],
  "place": [
   "Catedral da Aurora",
   "Cathedral of Dawn"
  ]
 },
 {
  "id": "gunslinger",
  "name": [
   "Pistoleiro",
   "Gunslinger"
  ],
  "role": [
   "Atirador",
   "Marksman"
  ],
  "bio": [
   "Dispare, recarregue e alterne para munição especial que atravessa inimigos.",
   "Shoot, reload and switch to special rounds that pierce enemies."
  ],
  "ult": [
   "Último Duelo",
   "Last Duel"
  ],
  "power": [
   "Doze tiros rápidos priorizam o alvo mais próximo.",
   "Fire twelve rapid shots at the nearest target first."
  ],
  "place": [
   "Desfiladeiro Rubro",
   "Crimson Gorge"
  ]
 },
 {
  "id": "chronomancer",
  "name": [
   "Cronomante",
   "Chronomancer"
  ],
  "role": [
   "Controle",
   "Control"
  ],
  "bio": [
   "Seus golpes desaceleram inimigos e acumulam fragmentos. Gaste-os para abrir uma zona temporal.",
   "Hits slow enemies and build up shards. Spend them to open a time field."
  ],
  "ult": [
   "Hora Zero",
   "Zero Hour"
  ],
  "power": [
   "Congela a horda e reinicia habilidades próximas.",
   "Freeze the horde and refresh nearby skills."
  ],
  "place": [
   "Torre das Horas",
   "Tower of Hours"
  ]
 },
 {
  "id": "archer",
  "name": [
   "Arqueira",
   "Archer"
  ],
  "role": [
   "Precisão",
   "Precision"
  ],
  "bio": [
   "Dispara contra vários alvos. E faz chover flechas sobre o alvo ou à sua frente.",
   "Hits multiple targets. Press E to rain arrows on your target or straight ahead."
  ],
  "ult": [
   "Chuva Astral",
   "Astral Rain"
  ],
  "power": [
   "Uma tempestade de flechas segue o alvo.",
   "A storm of arrows follows your target."
  ],
  "place": [
   "Mata do Poente",
   "Sunset Woods"
  ]
 },
 {
  "id": "druid",
  "name": [
   "Druida",
   "Druid"
  ],
  "role": [
   "Controle",
   "Control"
  ],
  "bio": [
   "Espalha veneno com esporos. E cria um bosque que prende a horda e cura aliados.",
   "Spreads poison with spores. Press E to grow a grove that traps enemies and heals allies."
  ],
  "ult": [
   "Floresta Ancestral",
   "Ancient Forest"
  ],
  "power": [
   "Raízes imobilizam a horda e curam aliados.",
   "Roots trap the horde and heal allies."
  ],
  "place": [
   "Jardim dos Esporos",
   "Spore Garden"
  ]
 },
 {
  "id": "berserker",
  "name": [
   "Berserker",
   "Berserker"
  ],
  "role": [
   "Corpo a corpo",
   "Melee"
  ],
  "bio": [
   "Golpeia ao redor e fica mais forte ao perder vida. E gira os machados e drena vida em movimento.",
   "Strikes nearby foes and grows stronger as HP drops. Press E to spin axes and drain life on the move."
  ],
  "ult": [
   "Ira dos Titãs",
   "Titan's Wrath"
  ],
  "power": [
   "Machados giratórios drenam vida ao seu redor.",
   "Spinning axes drain life around you."
  ],
  "place": [
   "Vale da Fúria",
   "Valley of Fury"
  ]
 },
 {
  "id": "tempest",
  "name": [
   "Tempestária",
   "Stormcaller"
  ],
  "role": [
   "Relâmpagos",
   "Lightning"
  ],
  "bio": [
   "Raios saltam entre inimigos. E invoca um ciclone que puxa a horda e pulsa eletricidade.",
   "Lightning arcs between enemies. Press E to summon a cyclone that pulls foes in and pulses with electricity."
  ],
  "ult": [
   "Juízo da Tormenta",
   "Storm's Judgment"
  ],
  "power": [
   "Relâmpagos atingem até seis alvos por pulso.",
   "Lightning hits up to six targets per pulse."
  ],
  "place": [
   "Picos da Tormenta",
   "Storm Peaks"
  ]
 },
 {
  "id": "witch",
  "name": [
   "Bruxa",
   "Witch"
  ],
  "role": [
   "Maldição lunar",
   "Lunar hexes"
  ],
  "bio": [
   "Cada 3º feitiço explode. E cria um caldeirão que desacelera e corrói grupos.",
   "Every third spell bursts. E brews a cauldron that slows and corrodes groups."
  ],
  "ult": [
   "Lua de Absinto",
   "Wormwood Moon"
  ],
  "power": [
   "Uma lua amaldiçoa a área e explode no fim.",
   "A moon curses the area and detonates at the end."
  ],
  "place": [
   "Brejo das Velas",
   "Candlefen"
  ]
 },
 {
  "id": "bard",
  "name": [
   "Bardo",
   "Bard"
  ],
  "role": [
   "Ritmo e cura",
   "Rhythm and healing"
  ],
  "bio": [
   "O 4º acorde cura aliados próximos. E toca ondas que aceleram a recarga de habilidades.",
   "Every fourth chord heals nearby allies. E plays waves that speed up skill recovery."
  ],
  "ult": [
   "Grande Bis",
   "Grand Encore"
  ],
  "power": [
   "Três refrões curam e restauram a esquiva do grupo próximo.",
   "Three choruses heal and refresh nearby allies' dashes."
  ],
  "place": [
   "Palco das Marés",
   "Tidal Stage"
  ]
 },
 {
  "id": "hero",
  "name": [
   "Herói",
   "Hero"
  ],
  "role": [
   "Espada e bravura",
   "Blade and valor"
  ],
  "bio": [
   "O 3º corte varre a área. E avança e emite ondas de choque com a espada.",
   "Every third swing sweeps the area. E lunges and unleashes sword shockwaves."
  ],
  "ult": [
   "Lâminas da Alvorada",
   "Dawn Blades"
  ],
  "power": [
   "Duas espadas orbitam o herói e cortam os inimigos.",
   "Twin swords orbit the hero and cut through enemies."
  ],
  "place": [
   "Bastião Celeste",
   "Sky Bastion"
  ]
 },
 {
  "id": "demon",
  "name": [
   "Demônio",
   "Demon"
  ],
  "role": [
   "Sangue e risco",
   "Blood and risk"
  ],
  "bio": [
   "Golpes mais fortes com pouca vida. E sacrifica 12% da vida atual para drenar inimigos.",
   "Low health empowers hits. E sacrifices 12% of current health to drain enemies."
  ],
  "ult": [
   "Boca do Abismo",
   "Abyssal Maw"
  ],
  "power": [
   "Atrai inimigos comuns e devora a vida dos alvos próximos.",
   "Pulls in lesser foes and devours nearby enemies' life."
  ],
  "place": [
   "Fosso Escarlate",
   "Scarlet Pit"
  ]
 },
 {
  "id": "princess",
  "name": [
   "Princesa",
   "Princess"
  ],
  "role": [
   "Cristais e proteção",
   "Crystals and protection"
  ],
  "bio": [
   "Cristais ricocheteiam entre três alvos. E cria um jardim que protege aliados e retarda inimigos.",
   "Crystals bounce across three foes. E grows a garden that shields allies and slows foes."
  ],
  "ult": [
   "Corte das Rosas",
   "Court of Roses"
  ],
  "power": [
   "Pétalas em expansão protegem o grupo em cada floração.",
   "Expanding petals shield the party with each bloom."
  ],
  "place": [
   "Palácio de Vidro",
   "Glass Palace"
  ]
 },
 {
  "id": "angel",
  "name": [
   "Anja",
   "Angel"
  ],
  "role": [
   "Lança e proteção",
   "Lance and protection"
  ],
  "bio": [
   "A lança perfura em linha e se alarga no 3º golpe. E protege quem tem menos vida dentro do halo.",
   "Pierce foes in a line, wider every third hit. E guards the ally with the lowest health in the halo."
  ],
  "ult": [
   "Legião do Firmamento",
   "Host of Heaven"
  ],
  "power": [
   "Doze lanças celestes caem ao seu redor em espiral.",
   "Twelve heavenly spears fall around you in a spiral."
  ],
  "place": [
   "Sétimo Céu",
   "Seventh Heaven"
  ]
 }
];
