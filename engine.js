(function(g,f){if(typeof module==='object'&&module.exports)module.exports=f();else g.Rift=f()})(globalThis,function(){
'use strict';
const old=[
['aegis','Aegis-7','Tank','#56e9ff','Bulwark','shield',108,19,10],
['nyx','Nyx Vale','Assault','#b27cff','Phase Rush','dash',85,25,5],
['bront','Bront','Tank','#ff923c','Faultline','quake',130,18,12],
['sable','Sable Quill','Assault','#a3ed71','Marked Prey','mark',93,24,7],
['morrow','Morrow-IX','Support','#40e4ae','Gravity Well','vortex',108,20,8],
['cinder','Cinderwake','Assault','#ff564e','Solar Flare','fire',91,30,5],
['vesper','Vesper Tide','Tank','#31c9fc','Undertow','drain',133,22,12],
['solstice','Solstice Prime','Assault','#ffe07b','Event Horizon','nova',109,30,8],
['umbra','The Unmoored','Assault','#a372ff','Null Crown','vortex',102,31,6],
['frost','Frostline','Tank','#a6eaff','Absolute Zero','freeze',127,23,11],
['arc','Arc-Delta','Assault','#60a5ff','Chain Surge','chain',89,27,6],
['verdant','Verdant','Support','#99fba7','Renewal Field','heal',103,19,7],
['prism','Prism Warden','Support','#ff8ecc','Refraction','shield',110,22,9],
['dune','Dune Colossus','Tank','#ffc178','Sandquake','quake',145,21,13],
['cipher','Cipher-Null','Support','#7c91ff','Signal Override','mark',101,26,8],
['aurora','Aurora Ascendant','Support','#cdfaf3','Prismatic Dawn','heal',126,28,10]];
const newer=[
['drake','Drake-9','Tank','#ff3159','Crimson Breaker','fire',119,25,9],
['pulse','Pulsewave','Assault','#ff79e6','Neon Transit','dash',86,29,5],
['atlas','Atlas Forged','Tank','#ffcf58','Titanfall','quake',149,23,14],
['jade','Jade Circuit','Support','#58ff9e','Crystal Bloom','heal',117,25,8],
['noir','Noir Vex','Assault','#fa63ba','Shadow Burst','mark',94,32,6],
['helios','Helios Monk','Support','#ffb557','Photon Dome','shield',121,26,10],
['tempest','Tempest IX','Assault','#aa79ff','Thunder Link','chain',105,34,7],
['abyss','Abyss-8','Tank','#3bafff','Tidal Grasp','vortex',140,24,12],
['pearl','Pearl Arc','Support','#ffb4c9','Restoration','heal',128,25,10],
['venom','Venom Array','Assault','#d0ff50','Corrosive Wave','fire',99,33,6],
['sabre','Sabre Regent','Assault','#fa6c85','Crimson Edge','dash',107,34,7],
['regent','Regent Blue','Tank','#6e9fff','King’s Guard','shield',146,26,13],
['magma','Magma Engine','Tank','#ff5e2b','Molten Rupture','nova',147,28,12],
['sky','Sky Prism','Support','#9ce8ff','Crystal Stasis','freeze',117,29,9],
['astral','Astral Archon','Assault','#ca86ff','Star Collapse','vortex',112,37,8],
['empress','Solara Empress','Support','#faffb0','Radiant Dominion','nova',130,34,10]];
const rarity=['Common','Uncommon','Rare','Epic','Legendary','Mythic'];
const factionNames=['Frostguard','Solar Forge','Verdant Order','Astral Void','Abyssal Tide','Neon Syntax','Dune Dynasty','Prism Ascendancy'];
const heroNames=[
['Glacier Halcyon','Tempest Auron','Rime Sentinel','Zephyr Frost','Cryo-11','Whiteout Vale','Hail Revenant','Glint Stratos','Boreal Warden','Northstar Relay','Sleet Horizon','Storm Seer','Tundra Arc','Permafrost Rex','Icefall Monarch','Aurora Boreas'],
['Ember Rook','Pyre Valkyr','Cobalt Cinder','Forge Titan','Solar Zeal','Saffron Spark','Blaze Vanta','Helion Guard','Ignis Wraith','Copper Dawn','Flare Regent','Obsidian Vow','Molten Lyra','Starfire Omen','Corona Sovereign','Infernal Zenith'],
['Moss Vireo','Jade Oracle','Fern Echo','Flora Nexus','Thorn Ward','Bramble Iris','Clover Circuit','Viridian Pulse','Grove Titan','Lichen Spirit','Canopy Guardian','Sylvan Forge','Bloom Archon','Oaken Zenith','Emerald Eidolon','Gaea Prime'],
['Noctis Echo','Nebula Scribe','Vanta Shade','Orion Rift','Astral Vesper','Lunar Vow','Dusk Relay','Umbriel Phantom','Obscura Core','Gravity Specter','Eclipse Raven','Quasar Knight','Nova Abyss','Midnight Halo','Void Emperor','Cosmic Paradox'],
['Aqua Lantern','Coral Reef','Tide Runner','Nacre Ward','Delta Mariner','Blue Nautilus','Pearl Current','Kelp Sentinel','Ondine Arc','Manta Surge','Reefbreaker','Abyss Diver','Poseidra Core','Cyan Leviathan','Deepwater Crown','Oceanic Apex'],
['Neon Byte','Circuit Flux','Chroma Spark','Synth Aurora','Pixel Surge','Kilo Wisp','Vector Pulse','Lumen Runner','Chrome Relay','Magenta Echo','Syntax Raptor','Hyperlink Ace','Quantum Mod','Neon Eclipse','Spectra Nexus','Singularity Prime'],
['Dune Nomad','Sirocco Ward','Amber Vex','Mirage Crown','Quartz Guard','Terracotta Arc','Gilded Scout','Sable Dynasty','Jasper Sentinel','Sandstar Vizier','Oasis Knight','Topaz Rex','Sundial Monarch','Sphinx Zenith','Obelisk Emperor','Golden Ascendant'],
['Prism Lark','Pearlescent Vale','Opal Wing','Iridescent Arc','Halo Echo','Crystal Sol','Rose Quartz','Aether Light','Lucent Crown','Celeste Relay','Diamond Vow','Luminous Zenith','Iris Archon','Radiance Sovereign','Starweave Monarch','Spectrum Absolute']
];
const palettes=[['#70eaff','#a7c9ff','#d8ecff','#a388ff'],['#ff7758','#ffc06b','#ffdb83','#ef7568'],['#65ffc0','#98fa7f','#36e4ab','#d1f89b'],['#c788ff','#9981ff','#f682df','#8da7ff'],['#5fe4f2','#6b9dff','#ff94a3','#9af5f8'],['#fa7bda','#69f5ff','#bca8ff','#e7fe89'],['#ffcf7b','#e99964','#7ee9e6','#e5a1ff'],['#f4d5ff','#9ce7ff','#fff2a6','#a7f6d6']];
const abilityNames={shield:'Aegis Field',dash:'Phase Lunge',quake:'Seismic Pulse',mark:'Target Lock',vortex:'Gravity Collapse',fire:'Thermal Arc',drain:'Vitality Transfer',nova:'Supernova',freeze:'Stasis Field',chain:'Chain Lightning',heal:'Recovery Pulse',beam:'Focus Beam',orbit:'Orbital Discs',reflect:'Mirror Guard',blink:'Rift Shift',surge:'Energy Rally'};
const abilityTypes=Object.keys(abilityNames);
const extra=heroNames.flatMap((list,f)=>list.map((name,i)=>{
 const type=abilityTypes[(i+f*3)%16],role=['shield','quake','reflect','freeze'].includes(type)?'Tank':['heal','drain','surge','vortex'].includes(type)?'Support':'Assault',rank=i<3?0:i<6?1:i<9?2:i<12?3:i<15?4:5,base=(role==='Tank'?126:role==='Support'?105:88);
 return {id:'f'+f+'c'+i,name,role,accent:palettes[f][i%4],ability:name.split(' ')[0]+' '+abilityNames[type],type,hp:base+((i*7+f*5)%23)+rank*5,power:19+((i*3+f*5)%9)+rank*2+(role==='Assault'?5:0),armor:(role==='Tank'?10:role==='Support'?7:4)+((i+f)%4)+rank,index:32+f*16+i,rarity:rarity[rank],faction:factionNames[f],rank,mod:1+((i*7+f*3)%9)*.025,reach:155+((i*13+f*19)%76),cooldown:4.8+((i*5+f)%7)*.25,passive:['Ward','Momentum','Precision','Renewal'][i%4]};
}));
const heroes=old.concat(newer).map((a,i)=>({id:a[0],name:a[1],role:a[2],accent:a[3],ability:a[4],type:a[5],hp:a[6],power:a[7],armor:a[8],index:i,rarity:i<4||i===11?'Common':[7,8,15,28,30,31].includes(i)?'Legendary':i%4===0?'Epic':i%3===0?'Rare':'Uncommon',faction:'Founding Vanguard',rank:i<4?0:i%4,mod:1+(i%5)*.03,reach:180+(i%5)*10,cooldown:5.2+(i%3)*.3,passive:['Ward','Momentum','Precision','Renewal'][i%4]})).concat(extra);
const shortNames=["Rook", "Flick", "Brick", "Quill", "Moss", "Cinder", "Tide", "Halo", "Void", "Frost", "Volt", "Bloom", "Prism", "Dune", "Cipher", "Dawn", "Drake", "Surge", "Forge", "Jade", "Shade", "Ember", "Tempest", "Abyss", "Pearl", "Venom", "Sabre", "Crown", "Magma", "Sky", "Astral", "Solara", "Glint", "Slate", "Shiver", "Gale", "Chill", "Nix", "Hail", "Flake", "Boreal", "North", "Sleet", "Storm", "Tundra", "Icecap", "Avalanche", "Aurora", "Pyre", "Blaze", "Coal", "Torch", "Solar", "Saffron", "Spark", "Bolt", "Ignis", "Copper", "Flare", "Onyx", "Lava", "Comet", "Corona", "Inferno", "Fern", "Clover", "Ivy", "Flora", "Thorn", "Bramble", "Sprig", "Leaf", "Grove", "Lichen", "Canopy", "Root", "Petal", "Oak", "Emerald", "Gaia", "Echo", "Nebula", "Vant", "Orion", "Luna", "Crescent", "Dusk", "Umbra", "Obscura", "Vector", "Eclipse", "Quasar", "Nova", "Midnight", "Cosmos", "Zenith", "Ripple", "Coral", "Current", "Nacre", "Delta", "Mariner", "Shell", "Kelp", "Wave", "Manta", "Reef", "Diver", "Aqua", "Cyan", "Deepwater", "Levi", "Byte", "Circuit", "Chroma", "Synth", "Pixel", "Kilo", "Neon", "Lumen", "Chrome", "Glitch", "Syntax", "Link", "Quantum", "Pulse", "Spectrum", "Singularity", "Nomad", "Sirocco", "Amber", "Mirage", "Quartz", "Terra", "Gild", "Sand", "Jasper", "Sunstar", "Oasis", "Topaz", "Sundial", "Sphinx", "Obelisk", "Gold", "Lark", "Opal", "Ray", "Iris", "Aether", "Crystal", "Rose", "Haze", "Lucent", "Celeste", "Diamond", "Lux", "Ribbon", "Radiance", "Starbeam", "Kaleido"];
const signatureNames={shield:'Bastion',dash:'Rush',quake:'Quake',mark:'Brand',vortex:'Gravity',fire:'Ignite',drain:'Siphon',nova:'Detonate',freeze:'Stasis',chain:'Arc',heal:'Renew',beam:'Lance',orbit:'Orbit',reflect:'Mirror',blink:'Phase',surge:'Ignition'};
const augments=[
 ['Echo','Add an extra energy hit.'],['Barrier','Gain a small barrier.'],['Repair','Restore a little health.'],['Fracture','Expose the target for bonus damage.'],['Focus','Gain extra Overdrive energy.'],['Quickstep','Immediately reload your attack.'],['Reactor','Restore stamina.'],['Delay','Slow the target for two seconds.'],['Expose','Mark the target for bonus damage.'],['Rush','Briefly boost attack speed.']
];
const counts={};
heroes.forEach((h,i)=>{let n=counts[h.type]||0;counts[h.type]=n+1;h.name=shortNames[i];h.ability=h.name+' '+signatureNames[h.type];h.augment=n%augments.length;h.augmentName=augments[h.augment][0];});
const byId=Object.assign(Object.create(null),Object.fromEntries(heroes.map(x=>[x.id,x])));
const texts={shield:'Create a protective energy barrier and knock nearby enemies away.',dash:'Phase toward your target with temporary invulnerability and damage nearby enemies on arrival.',quake:'Release a broad shockwave, striking every enemy inside the displayed radius.',mark:'Mark up to three targets so later attacks deal 18% more damage; launch a volley at them.',vortex:'Pull nearby foes inward, slow them for two seconds and deal energy damage.',fire:'Launch three spreading energy bolts and scorch enemies in range for 2.5 seconds.',drain:'Damage nearby targets and restore health from a portion of the damage dealt.',nova:'Detonate a wide energy blast that damages all opponents in its radius.',freeze:'Slow enemies for three seconds and clear nearby hostile projectiles.',chain:'Jump electric energy through up to five nearby opponents.',heal:'Restore your health and nearby teammates; release a defensive energy pulse.',beam:'Fire a focused piercing energy beam through up to three marked opponents.',orbit:'Launch eight energy discs outward in a full circle, striking multiple enemies.',reflect:'Gain a stronger temporary energy shield and clear hostile projectiles in your radius.',blink:'Shift safely away from a threat, leave a damaging pulse and gain brief invulnerability.',surge:'Restore a little health and boost attack speed for 2.5 seconds.'};
const weaponNames=['Pulse Core','Arc Lens','Prism Staff','Gravity Gauntlet','Glacier Focus','Ember Disc','Jade Relay','Void Orb','Coral Lance','Neon Array','Dune Scepter','Opal Coil','Frost Rod','Solar Halo','Vine Prism','Quasar Ring','Abyss Lens','Chrome Crown','Saffron Relic','Iridescent Core','Storm Catalyst','Pyre Conduit','Emerald Sigil','Astral Forge','Tidal Matrix','Syntax Prism','Obelisk Focus','Diamond Array','Celestial Orb','Spectrum Engine'];
const weaponTypes=['Pulse','Burst','Pierce','Scatter','Rapid','Ward'];
const weaponDescriptions={Pulse:'Balanced, accurate energy projectiles.',Burst:'A slower, heavy energy projectile with increased damage.',Pierce:'Energy projectiles pass through up to two enemies.',Scatter:'Three spreading energy bolts. Useful against groups, but builds heat.',Rapid:'Fast, light energy bolts for continuous pressure.',Ward:'Each attack builds a small energy shield.'};
const weapons=weaponNames.map((name,i)=>({id:'w'+i,name,index:i,type:weaponTypes[i%6],rarity:rarity[Math.min(5,Math.floor(i/5))],accent:palettes[Math.floor(i/4)%8][i%4],power:3+Math.floor(i/3),rate:({Pulse:.41,Burst:.65,Pierce:.48,Scatter:.52,Rapid:.24,Ward:.46})[weaponTypes[i%6]],damage:({Pulse:1,Burst:1.8,Pierce:1.05,Scatter:.68,Rapid:.64,Ward:.93})[weaponTypes[i%6]],speed:560+(i%5)*25,description:weaponDescriptions[weaponTypes[i%6]]}));
const weaponById=Object.assign(Object.create(null),Object.fromEntries(weapons.map(x=>[x.id,x])));
const stageNames=['First Contact','Ion Storm','Ash Horizon','Blackout','Tidal Rupture','Solar Siege','Crystal Rift','Iron Dominion','Stormbreak','Gravity War','Ascension','Final Horizon','Frozen Gate','Thunder Vault','Frostbite','Polar Siege','Glacial Crown','Blazing Foundry','Crimson Reactor','Obsidian Keep','Volcanic Heart','Forge Zenith','Emerald Labyrinth','Wild Circuit','Verdant Siege','Abyssal Depths','Coral Tempest','Neon Overload','Quantum Lock','Chrome Citadel','Desert Citadel','Obelisk Trial','Void Awakening','Astral Eclipse','Prism Reckoning','Infinity Break'];
const regions=['Neon District','Solar Citadel','Frostguard Reach','Forge Reactor','Verdant Confluence','Void Frontier'];
const arenaMaps=[
 {name:'Neon District',icon:'⚡',color:'#50edff',floor:'#102943',terrain:'boost',terrainName:'Acceleration lanes',desc:'A luminous city platform with speed-charging circuits.'},
 {name:'Storm Spire',icon:'⛈',color:'#8599ff',floor:'#151d49',terrain:'drag',terrainName:'Static fields',desc:'A storm-battered tower with violet electrical fields.'},
 {name:'Ash Horizon',icon:'🌋',color:'#ff904d',floor:'#3c1c1e',terrain:'drag',terrainName:'Ember vents',desc:'Obsidian platforms above molten rivers and glowing vents.'},
 {name:'Tidal Ruins',icon:'🌊',color:'#37e6dc',floor:'#073a47',terrain:'current',terrainName:'Tidal currents',desc:'Flooded stone ruins with flowing turquoise water.'},
 {name:'Glacier Fortress',icon:'❄',color:'#a5e7ff',floor:'#183653',terrain:'drag',terrainName:'Frost fields',desc:'A frozen fortress with wide glacial channels.'},
 {name:'Crystal Cavern',icon:'💎',color:'#cd91ff',floor:'#2d1950',terrain:'boost',terrainName:'Crystal conduits',desc:'A luminous cavern of amethyst and blue crystals.'},
 {name:'Iron Foundry',icon:'⚙',color:'#ffc06c',floor:'#3b252e',terrain:'boost',terrainName:'Conveyor lanes',desc:'An industrial arena surrounded by molten steel.'},
 {name:'Crimson Reactor',icon:'🔥',color:'#ff627f',floor:'#45172d',terrain:'drag',terrainName:'Reactor fields',desc:'A scarlet power core with unstable energy zones.'},
 {name:'Verdant Sanctuary',icon:'🌿',color:'#80f2a5',floor:'#133a32',terrain:'boost',terrainName:'Vitality lanes',desc:'An ancient forest temple reclaimed by emerald light.'},
 {name:'Coral Abyss',icon:'🐚',color:'#46d9ff',floor:'#134052',terrain:'current',terrainName:'Reef currents',desc:'A marine sanctuary lit by bioluminescent coral.'},
 {name:'Dune Citadel',icon:'☀',color:'#ffd279',floor:'#483526',terrain:'drag',terrainName:'Drifting sand',desc:'Golden sandstone corridors and monolithic obelisks.'},
 {name:'Astral Void',icon:'✦',color:'#ed95ff',floor:'#301b4e',terrain:'current',terrainName:'Gravity streams',desc:'A celestial platform suspended in a luminous nebula.'}
];
const stageMapIds=[0,1,2,0,3,2,5,6,1,11,5,11,4,1,4,4,4,6,7,2,2,6,8,8,8,3,9,0,5,6,10,10,11,11,5,11];
const puzzleInfo={free:'Link any relay',order:'Sequence circuit',phase:'Pulse-gate circuit',key:'Switch circuit',orderphase:'Ordered pulse gates',keyorder:'Switch + sequence',all:'Switch + ordered gates'};
function puzzleFor(stage,wave=1){if(stage<5)return 'free';if(stage<11)return 'order';if(stage<17)return 'phase';if(stage<23)return 'key';if(stage<29)return wave%2?'orderphase':'keyorder';return wave%2?'all':'keyorder'}
function relayCount(stage,wave,difficulty='veteran'){return Math.min(6,2+Math.floor(stage/10)+Math.floor(wave-1)+(stage>=12&&difficulty==='nightmare'?1:0))}
const stages=stageNames.map((name,i)=>({id:i,name,region:regions[Math.floor(i/6)],color:arenaMaps[stageMapIds[i]].color,map:stageMapIds[i],tier:Math.floor(i/6),waves:2+Math.floor(i/12),reward:42+i*5,xp:55+i*10,level:1+Math.floor(i/3),modifier:puzzleInfo[puzzleFor(i)]}));
const nonstarters=heroes.filter(h=>!['aegis','nyx','bront','verdant'].includes(h.id)).sort((a,b)=>rarity.indexOf(a.rarity)-rarity.indexOf(b.rarity)||a.index-b.index);
const milestoneNeeds=[3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,36];
const groups=Array.from({length:26},(_,i)=>({id:'pack'+i,name:i<18?regions[Math.min(5,Math.floor((milestoneNeeds[i]-1)/6))]+' Cache '+(i+1):'Mastery Cache '+(i-17),need:i<18?milestoneNeeds[i]:Math.min(36,8+(i-18)*4),mastery:i<18?0:4+(i-18)*4,heroes:i%2===0?[nonstarters[Math.floor(i/2)*12].id]:[],weapon:i%3===1?'w'+(i+4):null,credits:34+i*3,cores:1+Math.floor(i/9),alloy:2+Math.floor(i/8),gems:8+Math.floor(i/2),sigils:3+Math.floor(i/4)}));
function masteryCount(s){return Object.values(s.mastery||{}).filter(x=>x==='veteran'||x==='nightmare').length}
function packReady(s,g){return !!g&&s.cleared>=g.need&&masteryCount(s)>=g.mastery&&!s.packs.includes(g.id)}
function packRequirement(s,g){return 'Operations '+Math.min(s.cleared,g.need)+'/'+g.need+(g.mastery?' · Veteran+ victories '+Math.min(masteryCount(s),g.mastery)+'/'+g.mastery:'')}
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),copy=x=>JSON.parse(JSON.stringify(x));
const difficulties={standard:{name:'Standard',hp:1,attack:.86,speed:.96,extra:0,wind:1.16},veteran:{name:'Veteran',hp:1.16,attack:1.13,speed:1.05,extra:1,wind:1},nightmare:{name:'Nightmare',hp:1.38,attack:1.31,speed:1.12,extra:2,wind:.84}};
function accountLevel(xp){return Math.min(60,1+Math.floor(Math.sqrt(Math.max(0,xp)/90)))}
function xpProgress(xp){let level=accountLevel(xp),base=90*(level-1)**2,next=90*level**2;return {level,xp,base,next,progress:level===60?100:clamp((xp-base)/(next-base)*100,0,100)}}
function initial(){return {version:11,credits:0,cores:1,alloy:2,gems:0,sigils:0,xp:0,owned:{aegis:1,nyx:1,bront:1,verdant:1},weapons:{w0:1,w1:1,w2:1,w3:1},equipped:'nyx',weapon:'w0',cleared:0,packs:[],wins:0,records:{},mastery:{},rewardTiers:{},difficulty:'veteran'}}
function migrate(s){let d=initial();if(!s||typeof s!=='object'||![7,8,9,10,11].includes(s.version))return d;for(const k of ['credits','cores','alloy','gems','sigils','xp','wins','cleared'])if(Number.isFinite(s[k]))d[k]=clamp(Math.floor(s[k]),0,k==='cleared'?36:1e6);if(Array.isArray(s.cleared))d.cleared=clamp(s.cleared.length,0,36);if(s.owned&&typeof s.owned==='object'&&Object.keys(s.owned).some(id=>own(byId,id)))d.owned={};for(const [id,v] of Object.entries(s.owned||{}))if(byId[id])d.owned[id]=clamp(Math.floor(typeof v==='object'?v.level:v)||1,1,30);for(const [id,v] of Object.entries(s.weapons||{}))if(weaponById[id])d.weapons[id]=clamp(Math.floor(v)||1,1,15);if(own(d.owned,s.equipped))d.equipped=s.equipped;else if(own(d.owned,s.selected))d.equipped=s.selected;else if(!own(d.owned,d.equipped))d.equipped=Object.keys(d.owned)[0];if(own(d.weapons,s.weapon))d.weapon=s.weapon;if(Array.isArray(s.packs))d.packs=s.packs.filter(id=>groups.some(g=>g.id===id));if(s.version===7){d.gems+=d.cleared*3+d.packs.length*4;d.sigils+=d.cleared+d.packs.length*2;}if(s.records&&typeof s.records==='object')d.records=s.records;if(s.mastery&&typeof s.mastery==='object')for(const [k,v] of Object.entries(s.mastery))if(/^(?:[0-9]|[12][0-9]|3[0-5])$/.test(k)&&['veteran','nightmare'].includes(v))d.mastery[k]=v;if(s.rewardTiers&&typeof s.rewardTiers==='object')for(const [k,v] of Object.entries(s.rewardTiers))if(/^(?:[0-9]|[12][0-9]|3[0-5])$/.test(k)&&own(difficulties,v))d.rewardTiers[k]=v;if(own(difficulties,s.difficulty))d.difficulty=s.difficulty;return d}
function stats(id,level=1){const h=byId[id];if(!h)throw Error('Unknown champion.');return {...h,level,hp:h.hp+level*6,power:h.power+level*1.65,armor:h.armor+Math.floor(level*.5),cooldown:({heal:10,reflect:8,freeze:8.8,nova:9,shield:8,beam:7,drain:8.5,orbit:9,blink:7.5,surge:8.5})[h.type]||7.6,reach:1,rating:Math.round(h.hp/5+h.power*2+h.armor*2+level*5)}}
function weaponStats(id,lv=1){const w=weaponById[id];if(!w)throw Error('Unknown relic.');return {...w,level:lv,power:w.power+(lv-1)*1.45,rating:Math.round((w.power+(lv-1)*1.45)*2+w.damage/w.rate*10)}}
const oldDuelTexts={
 shield:'Deploy a luminous dome that absorbs damage, then strike the opponent with a shield pulse.',
 dash:'Phase through the opponent for a double-hit rush with a short evade window.',
 quake:'Slam the arena with a shockwave. Deals major break pressure and interrupts charge attacks.',
 mark:'Brand the opponent with a tracking rune. Your attacks deal extra damage for 5 seconds.',
 vortex:'Create a gravity spiral, delaying the opponent and dealing recurring energy damage.',
 fire:'Launch a fireburst and ignite the target for damage over 3 seconds.',
 drain:'Draw energy through a tether, dealing damage and restoring some health.',
 nova:'Trigger a large concentrated explosion that deals heavy single-target damage.',
 freeze:'Send a frost blast. Cancels the current enemy tell and temporarily freezes its next action.',
 chain:'Bounce three lightning arcs into the opponent, with each hit contributing break pressure.',
 heal:'Channel a healing field, restore 19% max health and heal a raid ally slightly.',
 beam:'Fire a focused energy lance that pierces some armor and deals strong break damage.',
 orbit:'Summon three orbiting discs that strike over 2 seconds while you fight.',
 reflect:'Raise a mirror barrier. The next incoming attack is reduced and partially reflected.',
 blink:'Teleport away from an incoming strike and empower the next two attacks.',
 surge:'Overclock your relic: faster attack recovery and higher damage for 4 seconds.'
};
const duelTexts={...texts,shield:'Gain a shield and knock nearby foes away with a defensive pulse.',dash:'Dash 205 units toward the aim direction, damaging enemies around your destination.',quake:'Create a 190-unit shockwave, briefly stun nearby enemies and clear nearby hostile bolts.',mark:'Mark up to three targets, damage them and increase later damage for five seconds.',vortex:'Create a gravity field for 2.4 seconds that pulls and damages nearby foes.',fire:'Launch three spreading fire bolts that burn targets for 2.5 seconds.',drain:'Siphon nearby foes within 225 units, healing from damage dealt.',nova:'Explode around the target in a wide radius, damaging foes and clearing hostile bolts.',freeze:'Freeze enemies in a wide area and clear incoming bolts near the target.',chain:'Arc lightning through up to five nearby opponents.',heal:'Restore 19% health, heal nearby allies and clear close hostile bolts.',beam:'Fire a focused 650-unit beam that pierces enemies and armor.',orbit:'Launch ten radial energy discs, each piercing a second target.',reflect:'Create a barrier and clear incoming bolts. The next hit is partially reflected.',blink:'Phase away from the target, briefly become invulnerable and boost your attacks.',surge:'Cool your relic, restore stamina and boost attack speed for four seconds.'};
const weaponEffects=Object.fromEntries(Object.entries(weaponDescriptions).map(([k,desc])=>[k,{desc}]));
function weaponRange(w){return Math.round(w.rate*100)/100}
function abilityInfo(id,lv=1){const h=stats(id,lv);return {name:h.ability,description:duelTexts[h.type],radius:1,cooldown:h.cooldown,impact:Math.round(h.power*h.mod),augment:h.augmentName,augmentDescription:augments[h.augment][1],passive:h.passive,passiveDescription:{Ward:'Start each sector with a small barrier.',Momentum:'Dash recharges faster.',Precision:'Shots deal 12% more damage below 30 heat.',Renewal:'Recover extra health between sectors.'}[h.passive]}}
function recruitCost(id){let h=byId[id];if(!h)throw Error('Unknown champion.');let r=rarity.indexOf(h.rarity);return{gems:12+8*r,sigils:3+r*2}}
function forgeCost(id){let w=weaponById[id];if(!w)throw Error('Unknown relic.');let r=rarity.indexOf(w.rarity);return{gems:10+6*r,alloy:4+r}}
function upgradeCost(l){return {credits:Math.round(95+55*l**1.18),cores:1+Math.floor(l/4),alloy:2+Math.floor(l/4)}}
function weaponCost(l){return {credits:Math.round(82+47*l**1.18),alloy:3+Math.floor(l/4),cores:l%4===0?1:0}}
function pay(s,c){for(const k in c)if(s[k]<c[k])throw Error('Not enough earned materials.');for(const k in c)s[k]-=c[k]}
function action(s,type,p={}){if(type==='equip'){if(!own(s.owned,p.id))throw Error('Champion not owned.');s.equipped=p.id;return {message:byId[p.id].name+' equipped.'}}if(type==='equipWeapon'){if(!own(s.weapons,p.id))throw Error('Relic not owned.');s.weapon=p.id;return {message:weaponById[p.id].name+' equipped.'}}if(type==='best'){s.equipped=Object.keys(s.owned).sort((a,b)=>stats(b,s.owned[b]).rating-stats(a,s.owned[a]).rating)[0];s.weapon=Object.keys(s.weapons).sort((a,b)=>weaponStats(b,s.weapons[b]).rating-weaponStats(a,s.weapons[a]).rating)[0];return {message:'Best hero and weapon equipped.'}}if(type==='difficulty'){if(!own(difficulties,p.id))throw Error('Unknown difficulty.');s.difficulty=p.id;return {message:difficulties[p.id].name+' selected.'}}if(type==='upgrade'){let l=s.owned[p.id];if(!own(s.owned,p.id)||l>=30)throw Error('Upgrade unavailable.');pay(s,upgradeCost(l));s.owned[p.id]++;return {message:byId[p.id].name+' reached level '+(l+1)}}if(type==='upgradeWeapon'){let l=s.weapons[p.id];if(!own(s.weapons,p.id)||l>=15)throw Error('Upgrade unavailable.');pay(s,weaponCost(l));s.weapons[p.id]++;return {message:weaponById[p.id].name+' reinforced.'}}if(type==='recruit'){if(!own(byId,p.id)||own(s.owned,p.id))throw Error('Champion already owned or unavailable.');pay(s,recruitCost(p.id));s.owned[p.id]=1;return{message:byId[p.id].name+' recruited.'}}if(type==='forge'){if(!own(weaponById,p.id)||own(s.weapons,p.id))throw Error('Relic already owned or unavailable.');pay(s,forgeCost(p.id));s.weapons[p.id]=1;return{message:weaponById[p.id].name+' forged.'}}if(type==='pack'){let g=groups.find(x=>x.id===p.id);if(!packReady(s,g))throw Error('Supply pack not available.');s.packs.push(g.id);let obtained=[],bonus={alloy:0,sigils:0};for(const id of g.heroes)if(!own(s.owned,id)){s.owned[id]=1;obtained.push(id)}if(g.weapon&&!own(s.weapons,g.weapon))s.weapons[g.weapon]=1;else if(g.weapon){s.alloy+=3;bonus.alloy=3;}for(const k of ['credits','cores','alloy','gems','sigils'])s[k]+=g[k];if(g.heroes.length&&!obtained.length){s.sigils+=4;bonus.sigils=4}return {pack:g,obtained,bonus}}throw Error('Unknown action.')}
const diffRank={standard:0,veteran:1,nightmare:2};
const rewardFactors={standard:.85,veteran:1.25,nightmare:1.65};
const rewardKeys=['credits','cores','alloy','gems','sigils','xp'];
function payout(stage,difficulty='standard'){
 const m=stages[stage]||stages[0],f=rewardFactors[difficulty]||rewardFactors.standard,high=diffRank[difficulty]||0;
 return {credits:Math.round((m.reward+(stage%6===5?60:0))*f),cores:(stage%2===1?1:0)+(high>0?1:0)+(high===2&&stage%3===2?1:0),alloy:Math.max(1,Math.round((1+(stage%6===5?2:0))*f)),gems:Math.max(1,Math.round((5+Math.floor(stage/6))*f)),sigils:Math.max(1,Math.round((2+Math.floor(stage/12))*f)),xp:Math.round(m.xp*f)}
}
function rewardPreview(s,stage,difficulty='standard'){
 const next=payout(stage,difficulty),old=s.rewardTiers?.[stage]||(stage<s.cleared?(s.mastery?.[stage]||s.records?.[stage]?.difficulty||'standard'):null),previous=old?payout(stage,old):null;
 if(old&&diffRank[old]>=diffRank[difficulty])return Object.fromEntries(rewardKeys.map(k=>[k,0]));
 return Object.fromEntries(rewardKeys.map(k=>[k,Math.max(0,next[k]-(previous?.[k]||0))]));
}
function reward(s,stage,mode,difficulty='standard',seconds=0){
 const empty={credits:0,cores:0,alloy:0,gems:0,sigils:0,xp:0,first:false};
 if(mode==='preview'||mode==='training')return empty;
 if(mode==='duel'){s.wins++;return empty}
 if(!own(diffRank,difficulty))difficulty='standard';
 let first=stage===s.cleared,medal=mode==='campaign'&&difficulty!=='standard'&&(!s.mastery[stage]||difficulty==='nightmare'&&s.mastery[stage]!=='nightmare'),r=rewardPreview(s,stage,difficulty);
 if(first)s.cleared++;
 if(medal)s.mastery[stage]=difficulty;
 if(!s.rewardTiers)s.rewardTiers={};if(rewardKeys.some(k=>r[k]>0))s.rewardTiers[stage]=difficulty;
 for(const k of rewardKeys)s[k]+=r[k];s.wins++;
 if(first||mode==='campaign'){let rec=s.records[stage];if(!rec||seconds<rec.seconds)s.records[stage]={seconds:Math.round(seconds),difficulty}}
 return {...r,first,medal,level:accountLevel(s.xp),difficulty,factor:rewardFactors[difficulty]}
}
/* Rift Circuit: move, capture relays, breach the Guardian and fight in a continuous arena. */
const W=960,H=540,STEP=1/30,MAXFLUX=100,TAU=2*Math.PI;
let serial=0;
const ent=o=>({id:++serial,...o}),alive=x=>x&&x.hp>0&&x.alive!==false,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),valid=n=>typeof n==='number'&&Number.isFinite(n);
const actionKinds=['strike','dodge','skill','ult','pulse'];
const skillEffects={shield:'shield',dash:'dashstrike',quake:'quake',mark:'mark',vortex:'vortex',fire:'fire',drain:'drain',nova:'explosion',freeze:'freeze',chain:'lightning',heal:'heal',beam:'beam',orbit:'orbit',reflect:'mirror',blink:'blink',surge:'surge'};
function newPlayer(id,level,slot=0,user='You',weaponId='w0',weaponLevel=1){
 const h=stats(id,level),w=weaponStats(weaponId,weaponLevel);
 return ent({hero:id,name:h.name,user,slot,level,hp:h.hp,maxHp:h.hp,power:h.power,armor:h.armor,role:h.role,type:h.type,color:h.accent,mod:h.mod,augment:h.augment,passive:h.passive,weapon:w.id,weaponName:w.name,weaponType:w.type,weaponPower:w.power,weaponRate:w.rate,weaponDamage:w.damage,weaponSpeed:w.speed,skillCooldown:h.cooldown,x:slot?260:180,y:slot?370:270,r:23,alive:true,shield:h.passive==='Ward'?12:0,flux:0,stamina:100,heat:0,overheat:0,skill:0,ultLock:0,recover:0,evadeCD:0,evade:0,boost:0,slow:0,mark:0,burn:0,hitFlash:0,facing:0,mx:0,my:0,ax:0,ay:0,shots:0,hits:0,dodges:0,captures:0,kills:0,ultUses:0,damageTaken:0,lastSeq:0,lastError:''});
}
function newGame(s,stage=0,mode='campaign',players,difficulty=s.difficulty||'veteran'){
 if(!Number.isInteger(stage)||stage<0||stage>=36)throw Error('Invalid operation.');
 if(mode==='campaign'&&stage>s.cleared)throw Error('Complete the previous operation.');
 if(!own(difficulties,difficulty)||['training','preview','duel'].includes(mode))difficulty='standard';
 const pp=players||[newPlayer(s.equipped,s.owned[s.equipped],0,'You',s.weapon,s.weapons[s.weapon])];
 if(mode==='duel'){pp[0].x=180;pp[0].y=270;pp[1].x=780;pp[1].y=270}
 const g={stage,map:stageMapIds[stage],mode,difficulty,players:pp,enemies:[],relays:[],zones:[],switchPad:null,keyReady:true,puzzle:'free',projectiles:[],hazards:[],effects:[],fields:[],clock:0,status:'playing',phase:mode==='duel'?'duel':'relay',wave:1,totalWaves:mode==='preview'?1:mode==='training'?1:2+Math.floor(stage/12),captured:0,needed:0,exposure:0,delay:0,rev:0,message:'',alertTime:0,winner:null,damage:0,score:0};
 if(mode==='duel'){announce(g,'DUEL · CLAIM THE ENERGY RELAYS');makeRelays(g,2);}
 else if(mode==='preview'){const t=enemy(g,'dummy',700,270,0);t.hp=t.maxHp=99999;g.enemies.push(t);pp[0].flux=100;announce(g,'ABILITY LAB · NO REWARDS')}
 else startPhase(g);
 return g
}
function announce(g,message,time=1.65){g.message=message;g.alertTime=time;g.rev++}
function fx(g,kind,x,y,X=x,Y=y,color='#77edff',text='',life=.6,size=1){g.effects.push(ent({kind,x,y,x2:X,y2:Y,color,text,life,max:life,size}));if(g.effects.length>110)g.effects.shift()}
function txt(g,t,text,color='#ffffff'){fx(g,'text',t.x,t.y-32,t.x,t.y-32,color,text,.8,.6)}
function gain(p,v){p.flux=Math.min(100,p.flux+v)}
function enemy(g,type,x,y,i){
 let d=difficulties[g.difficulty],boss=type==='boss',hp=(boss?235+g.stage*11:type==='sentry'?45+g.stage*2:36+g.stage*2)*d.hp*(g.mode==='raid'?(boss?1.7:1.35):1);
 return ent({name:boss?'Guardian '+(Math.floor(g.stage/6)+1):type==='sentry'?'Sentry':type==='chaser'?'Hunter':type==='weaver'?'Weaver':type==='dummy'?'Holo Target':'Drifter',type,heroIndex:(g.stage*11+i*17+32)%heroes.length,color:boss?stages[g.stage].color:type==='sentry'?'#ffb65b':type==='weaver'?'#c995ff':'#ff7a91',x,y,r:boss?39:type==='dummy'?34:21,hp:Math.round(hp),maxHp:Math.round(hp),armor:boss?10:2,power:(boss?18+g.stage*.65:8+g.stage*.31)*d.attack,alive:true,cool:boss?1.8:1+i*.3,pattern:i,slow:0,stun:0,mark:0,burn:0,burnTick:0,hitFlash:0,facing:Math.PI,shield:0});
}
const relayLayouts=[
 [[175,115],[785,110],[785,416],[175,416],[470,78],[470,462]],
 [[300,90],[810,270],[300,445],[110,270],[735,105],[735,435]],
 [[125,145],[465,87],[835,365],[465,453],[835,115],[120,420]],
 [[185,415],[810,115],[810,415],[180,110],[480,82],[480,458]],
 [[155,95],[495,140],[805,450],[470,450],[810,95],[150,450]],
 [[140,270],[320,85],[815,270],[630,455],[640,85],[320,455]],
 [[150,110],[810,430],[810,110],[150,430],[480,80],[480,460]],
 [[100,105],[860,105],[860,435],[100,435],[470,155],[470,385]],
 [[175,115],[480,82],[790,115],[790,420],[480,458],[175,420]],
 [[170,140],[750,90],[830,375],[380,450],[150,420],[530,115]],
 [[120,270],[320,95],[825,270],[320,445],[700,95],[705,445]],
 [[140,110],[820,430],[820,110],[140,430],[440,75],[520,465]]
];
const relayColors=['#30e6ff','#f8b45a','#ba8aff','#76ffbb','#ff79b9','#f3ed86'];
function makeRelays(g,n){
 const map=arenaMaps[g.map],base=relayLayouts[g.map],flip=(g.stage+g.wave)%2===0,shift=(g.wave-1)%base.length,layout=Array.from({length:base.length},(_,i)=>base[(i+shift)%base.length]);
 g.puzzle=g.mode==='duel'||g.mode==='training'?'free':puzzleFor(g.stage,g.wave);g.keyNeeded=['key','keyorder','all'].includes(g.puzzle);
 g.ordered=['order','orderphase','keyorder','all'].includes(g.puzzle);g.timed=['phase','orderphase','all'].includes(g.puzzle);g.keyReady=!g.keyNeeded;
 g.switchPad=g.keyNeeded?{x:flip?465:495,y:270,r:38,charge:0}:null;
 g.relays=layout.slice(0,n).map(([x,y],i)=>ent({x:flip?W-x:x,y,r:42,charge:0,active:true,owner:null,index:i,color:relayColors[i],phaseOffset:(i*.61+g.wave*.25)%2.6}));
 g.needed=n;g.captured=0;
 g.zones=g.mode==='duel'||g.mode==='training'?[]:[{x:flip?340:625,y:205+(g.wave%2?55:-55),r:68,color:map.color,kind:map.terrain,dir:flip?-1:1},{x:flip?690:260,y:350-(g.wave%2?40:-40),r:55,color:map.color,kind:map.terrain,dir:flip?1:-1}];
}
function relayState(g,r){
 if(!r.active)return 'linked';
 if(!g.keyReady)return 'key';
 if(g.ordered&&r.index!==g.captured)return 'locked';
 if(g.timed&&((g.clock+r.phaseOffset)%2.6)>=1.68)return 'waiting';
 return 'ready'
}
function startPhase(g){g.phase='relay';g.exposure=0;g.projectiles=[];g.hazards=[];g.fields=[];g.enemies=[];g.envAt=g.clock+5.8;
 let boss=enemy(g,'boss',530,270,0);boss.hp=boss.maxHp=Math.round(boss.maxHp*(g.mode==='training'?.62:1+.08*(g.wave-1)));g.enemies.push(boss);
 let n=g.mode==='training'?1:relayCount(g.stage,g.wave,g.difficulty);makeRelays(g,n);
 const count=g.mode==='training'?1:Math.min(5,1+Math.floor(g.stage/10)+Math.floor((g.wave-1)/2)+(g.difficulty==='nightmare'&&g.stage>17?1:0));for(let i=0;i<count;i++){let a=(i/count)*TAU+.6;g.enemies.push(enemy(g,i%3===1?'chaser':i%3===2&&g.stage>=12?'weaver':'sentry',480+Math.cos(a)*270,270+Math.sin(a)*155,i+1))}
 for(const p of g.players)if(alive(p)){p.hp=Math.min(p.maxHp,p.hp+(g.wave>1?Math.round(p.maxHp*(p.passive==='Renewal'?.42:.34)):0));p.shield=Math.min(p.shield+(p.passive==='Ward'?12:0),p.maxHp*.25);p.stamina=100;p.heat=0;}
 fx(g,'sector',480,270,480,270,arenaMaps[g.map].color,'',1.1,1.2);announce(g, (g.keyNeeded?'CHARGE THE SWITCH · ':g.ordered?'LINK IN ORDER · ':'LINK ')+n+' RELAYS',2.1)
}
function opponents(g,p){return (g.mode==='duel'?g.players.filter(t=>t!==p):g.enemies).filter(alive)}
function owner(g,id){return [...g.players,...g.enemies].find(t=>t.id===id)}
function nearest(g,p){return opponents(g,p).sort((a,b)=>dist(a,p)-dist(b,p))[0]}
function target(g,p){const tt=opponents(g,p);if(!tt.length)return p;return tt.sort((a,b)=>{let aim=p.aiming?{x:p.ax,y:p.ay}:p;return dist(a,aim)-dist(b,aim)+(a.type==='boss'&&g.phase==='relay'?140:0)-(b.type==='boss'&&g.phase==='relay'?140:0)})[0]}
function inputMove(p,i={}){p.mx=valid(i.mx)?clamp(i.mx,-1,1):0;p.my=valid(i.my)?clamp(i.my,-1,1):0;p.aiming=valid(i.ax)&&valid(i.ay);if(p.aiming){p.ax=clamp(i.ax,0,W);p.ay=clamp(i.ay,0,H)}}
function move(p,dx,dy){p.x=clamp(p.x+dx,p.r+7,W-p.r-7);p.y=clamp(p.y+dy,p.r+7,H-p.r-7)}
function shot(g,src,a,power,speed=520,r=6,kind='bolt',extra={}){if(g.projectiles.length>220)return;g.projectiles.push(ent({x:src.x+Math.cos(a)*(src.r+4),y:src.y+Math.sin(a)*(src.r+4),vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,r,src:src.id,team:src.hero?src.user:'enemy',power,kind,color:src.color,life:3,hit:[],pierce:0,...extra}))}
function hurt(g,t,power,s,opts={}){
 if(!alive(t))return 0;
 if(t.type==='boss'&&g.phase==='relay'){if(s?.hero&&g.clock-(t.lastShield||-1)>.45){t.lastShield=g.clock;fx(g,'shield',t.x,t.y,t.x,t.y,'#82cbff','',.35,.65);txt(g,t,'LINK RELAYS','#8feaff')}return 0}
 if(t.hero&&t.evade>0){if(!t.evadeReward){t.evadeReward=true;t.dodges++;gain(t,8);txt(g,t,'CLEAN DODGE','#8affd7')}return 0}
 if(t.hero&&t.reflect>0&&s&&s!==t){t.reflect=0;power*=.35;fx(g,'mirror',t.x,t.y,s.x,s.y,t.color,'',.5,.7);if(!s.hero||g.mode==='duel')hurt(g,s,power*.8,t)}
 let dmg=Math.max(1,Math.round(power*(t.mark>0?1.20:1)-(opts.pierce?0:t.armor*.23)));
 let absorbed=Math.min(t.shield||0,dmg);t.shield-=absorbed;dmg-=absorbed;t.hp=Math.max(0,t.hp-dmg);t.hitFlash=.16;
 if(t.hero)t.damageTaken+=dmg;
 if(s?.hero&&dmg){s.hits++;gain(s,Math.min(5,1+dmg*.075));g.damage+=dmg;}
 if(dmg>0){fx(g,'impact',t.x,t.y,t.x,t.y,s?.color||'#ffae91','',.28,.42);txt(g,t,'−'+dmg,s?.color||'#ffbcb7')}
 if(t.hp===0){t.alive=false;fx(g,'explosion',t.x,t.y,t.x,t.y,t.color,'',.85,.85);if(s?.hero)s.kills++;if(!t.hero&&t.type!=='boss'&&s?.hero){s.hp=Math.min(s.maxHp,s.hp+3);gain(s,7)}}
 return dmg
}
function clearHostile(g,p,r){g.projectiles=g.projectiles.filter(b=>!(b.team!==p.user&&(g.mode==='duel'||b.team==='enemy')&&dist(b,p)<r))}
function canUse(g,p,k){if(!alive(p)||g.status!=='playing'||g.delay>0)return 'Wait for the arena.';if(k==='strike')return p.overheat>0?'Cooling down':p.recover>0?'Reloading':'';if(k==='dodge')return p.evadeCD>0?'Dash recharging':p.stamina<27?'Low stamina':'';if(k==='skill')return p.skill>0?'Ability recharging':'';if(k==='ult')return p.flux<100||p.ultLock>0?'Charge Overdrive first':'';if(k==='pulse')return p.stamina<35?'Need 35 stamina':p.pulseCD>0?'Pulse recharging':'';return 'Unknown action'}
function direction(p,t){if(p.aiming&&Math.hypot(p.ax-p.x,p.ay-p.y)>8)return Math.atan2(p.ay-p.y,p.ax-p.x);return angle(p,t)}
function dash(g,p,a,range=150){const x=p.x,y=p.y;move(p,Math.cos(a)*range,Math.sin(a)*range);p.evade=.40;p.evadeReward=false;fx(g,'trail',x,y,p.x,p.y,p.color,'',.55,.75);fx(g,'blink',p.x,p.y,p.x,p.y,p.color,'',.40,.53)}
function fireWeapon(g,p,t){let a=direction(p,t),d=(p.power*.56+p.weaponPower*.90)*p.weaponDamage*(p.boost>0?1.18:1)*(p.passive==='Precision'&&p.heat<30?1.12:1);p.facing=a;p.shots++;p.recover=p.weaponRate*(p.boost>0?.68:1);p.heat=Math.min(100,p.heat+({Rapid:12,Burst:22,Scatter:19}[p.weaponType]||15));if(p.heat>=100)p.overheat=1.45;
 if(p.weaponType==='Scatter')for(let i=-1;i<=1;i++)shot(g,p,a+i*.16,d,p.weaponSpeed,6,'bolt');
 else shot(g,p,a,d,p.weaponSpeed,p.weaponType==='Burst'?11:5,p.weaponType==='Burst'?'burst':'bolt',{pierce:p.weaponType==='Pierce'?2:0});
 if(p.weaponType==='Ward')p.shield=Math.min(p.maxHp*.25,p.shield+2);
 fx(g,'windup',p.x,p.y,p.x+Math.cos(a)*50,p.y+Math.sin(a)*50,p.color,'',.19,.38)
}
function area(g,p,at,r,power,fn){for(const t of opponents(g,p))if(dist(t,at)<=r+t.r){let d=hurt(g,t,power,p);if(fn)fn(t,d)}}
function ability(g,p,t){let k=p.type,a=p.power*p.mod,at=dist(p,t)>310?{x:p.x+Math.cos(direction(p,t))*265,y:p.y+Math.sin(direction(p,t))*265}:t,directionAngle=direction(p,t);p.skill=p.skillCooldown;
 let v=skillEffects[k],col=p.color,near=['shield','quake','heal','orbit','reflect','blink','surge'].includes(k),X=near?p.x:at.x,Y=near?p.y:at.y;
 fx(g,v,p.x,p.y,X,Y,col,'',k==='orbit'?1.4:.85,.85);announce(g,byId[p.hero].ability.toUpperCase(),.9);
 if(k==='shield'){p.shield=Math.min(p.maxHp*.48,p.shield+p.maxHp*.25);area(g,p,p,140,a*.60,u=>move(u,Math.cos(angle(p,u))*55,Math.sin(angle(p,u))*55))}
 else if(k==='dash'){dash(g,p,directionAngle,205);area(g,p,p,115,a*1.4)}
 else if(k==='quake'){area(g,p,p,190,a*1.12,u=>{u.stun=.9});clearHostile(g,p,160)}
 else if(k==='mark'){for(const u of opponents(g,p).sort((x,y)=>dist(x,at)-dist(y,at)).slice(0,3)){u.mark=5;fx(g,'mark',u.x,u.y,u.x,u.y,col,'',.65,.6);hurt(g,u,a*.65,p)}}
 else if(k==='vortex'){g.fields.push(ent({x:at.x,y:at.y,r:130,life:2.4,tick:.1,src:p.id,kind:'vortex',color:col}));}
 else if(k==='fire'){for(let i=-1;i<=1;i++)shot(g,p,directionAngle+i*.19,a*.65,560,9,'fire',{burn:2.5})}
 else if(k==='drain'){area(g,p,p,225,a*1.05,(u,d)=>{p.hp=Math.min(p.maxHp,p.hp+d*.38);fx(g,'drain',p.x,p.y,u.x,u.y,col,'',.65,.65)})}
 else if(k==='nova'){area(g,p,at,155,a*1.65);clearHostile(g,{...p,x:at.x,y:at.y},130)}
 else if(k==='freeze'){area(g,p,at,170,a*.75,u=>u.slow=3);clearHostile(g,{...p,x:at.x,y:at.y},180)}
 else if(k==='chain'){let from=p;for(const u of opponents(g,p).filter(u=>dist(p,u)<350).sort((x,y)=>dist(p,x)-dist(p,y)).slice(0,5)){fx(g,'lightning',from.x,from.y,u.x,u.y,col,'',.55,.7);hurt(g,u,a*.95,p);from=u}}
 else if(k==='heal'){p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.19));for(const u of g.players)if(u!==p&&g.mode!=='duel'&&dist(p,u)<270&&alive(u)){u.hp=Math.min(u.maxHp,u.hp+u.maxHp*.12);fx(g,'heal',u.x,u.y,u.x,u.y,col,'',.6,.6)}clearHostile(g,p,100)}
 else if(k==='beam'){let ux=Math.cos(directionAngle),uy=Math.sin(directionAngle);fx(g,'beam',p.x,p.y,p.x+ux*650,p.y+uy*650,col,'',.60,.9);for(const u of opponents(g,p)){let x=u.x-p.x,y=u.y-p.y;if(x*ux+y*uy>0&&x*ux+y*uy<650&&Math.abs(x*uy-y*ux)<u.r+22)hurt(g,u,a*1.4,p,{pierce:true})}}
 else if(k==='orbit'){for(let i=0;i<10;i++)shot(g,p,TAU*i/10,a*.66,390,9,'orbit',{pierce:1})}
 else if(k==='reflect'){p.reflect=4;p.shield=Math.min(p.maxHp*.48,p.shield+p.maxHp*.21);clearHostile(g,p,220)}
 else if(k==='blink'){dash(g,p,directionAngle+Math.PI,180);p.boost=3;clearHostile(g,p,120)}
 else if(k==='surge'){p.boost=4;p.heat=0;p.overheat=0;p.stamina=100;}
 switch(p.augment){case 0:if(dist(p,t)<300)hurt(g,t,a*.25,p);break;case 1:p.shield=Math.min(p.maxHp*.45,p.shield+8);break;case 2:p.hp=Math.min(p.maxHp,p.hp+7);break;case 3:if(t!==p)t.mark=3;break;case 4:gain(p,10);break;case 5:p.recover=0;break;case 6:p.stamina=Math.min(100,p.stamina+25);break;case 7:if(t!==p)t.slow=2;break;case 8:if(t!==p)t.mark=5;break;case 9:p.boost=Math.max(p.boost,1.5);break}
}
function command(g,user,cmd){const p=g.players.find(p=>p.user===user),k=cmd?.kind;if(!p||!actionKinds.includes(k))throw Error('Unknown action.');const error=canUse(g,p,k);if(error)throw Error(error);const t=target(g,p);if(k==='strike')fireWeapon(g,p,t);else if(k==='dodge'){let a=Math.hypot(p.mx,p.my)>.1?Math.atan2(p.my,p.mx):direction(p,t)+Math.PI;p.stamina-=27;p.evadeCD=p.passive==='Momentum'?1.65:2.05;dash(g,p,a)}
 else if(k==='skill')ability(g,p,t);else if(k==='pulse'){p.stamina-=35;p.pulseCD=3;clearHostile(g,p,210);fx(g,'quake',p.x,p.y,p.x,p.y,'#a8fbff','',.7,1.25);area(g,p,p,155,p.power*.65,t=>t.slow=1);announce(g,'PULSE · PROJECTILES CLEARED',.7)}
 else if(k==='ult'){p.flux=0;p.ultLock=8;p.ultUses++;clearHostile(g,p,310);fx(g,'ultimate',p.x,p.y,t.x,t.y,'#fff1a8','',.95,1.1);area(g,p,t,175,p.power*2.9);announce(g,'OVERDRIVE',1.1)}return true}
function hazard(g,type,x,y,r,power,life=1.05,s=null){if(g.hazards.length<30)g.hazards.push(ent({type,x,y,r,power,time:life,max:life,src:s?.id||0,color:type==='laser'?'#ff77ac':'#ff966b'}))}
function enemyTick(g,e,dt){if(!alive(e)||e.type==='dummy')return;let p=g.players.filter(alive).sort((a,b)=>dist(a,e)-dist(b,e))[0];if(!p)return;let d=dist(p,e),a=angle(e,p),boss=e.type==='boss',diff=difficulties[g.difficulty];e.facing=a;
 if(e.stun>0)return;
 if(!boss){let speed=(e.type==='chaser'?91:58)*diff.speed*(e.slow>0?.39:1);if(d>(e.type==='chaser'?75:220))move(e,Math.cos(a)*speed*dt,Math.sin(a)*speed*dt);else if(e.type==='sentry'&&d<150)move(e,-Math.cos(a)*speed*dt,-Math.sin(a)*speed*dt)}
 else{let dest={x:480+Math.sin(g.clock*.7)*120,y:270+Math.cos(g.clock*.55)*70};let a2=angle(e,dest);if(dist(e,dest)>10)move(e,Math.cos(a2)*42*dt,Math.sin(a2)*42*dt)}
 e.cool-=dt*(e.slow>0?.55:1);if(e.cool>0)return;
 if(boss){
  let kind=(e.pattern++ + g.stage+g.wave)%4;const rage=e.hp<e.maxHp*.45||g.phase==='breach';
  if(kind===0){hazard(g,'blast',p.x,p.y,84+(rage?12:0),e.power*1.3,.88*diff.wind,e);if(g.wave>1)hazard(g,'blast',p.x+Math.sin(a)*95,p.y-Math.cos(a)*95,60,e.power,.99*diff.wind,e)}
  else if(kind===1){for(let i=0;i<(rage?12:9);i++)shot(g,e,i*TAU/(rage?12:9)+g.clock*.1,e.power*.67,220*diff.speed,8,'enemy')}
  else if(kind===2){for(let i=-2;i<=2;i++)shot(g,e,a+i*.19,e.power*.72,270*diff.speed,7,'enemy')}
  else{hazard(g,'laser',p.x,p.y,35,e.power*1.22,1.15*diff.wind,e);if(g.hazards.length)g.hazards.at(-1).horizontal=(e.pattern%2===0)}
  e.cool=(rage?1.55:1.9)*diff.wind/(1+.055*(g.wave-1));
 }else{if(e.type==='chaser'&&d<140)hazard(g,'blast',p.x,p.y,64,e.power*1.1,.85*diff.wind,e);else if(e.type==='weaver'){for(let i=-1;i<=1;i++)shot(g,e,a+i*.2,e.power*.75,200*diff.speed,6,'enemy')}else shot(g,e,a,e.power,205*diff.speed,6,'enemy');e.cool=(e.type==='sentry'?2.3:2.55)*diff.wind}
}
function tick(g,inputs={},dt=STEP){if(g.status!=='playing')return g;dt=clamp(dt,.001,.07);g.clock+=dt;g.alertTime=Math.max(0,g.alertTime-dt);g.effects=g.effects.filter(f=>(f.life-=dt)>0);
 for(const u of [...g.players,...g.enemies])for(const k of ['hitFlash','slow','mark','stun','reflect','boost','recover','evade','evadeCD','skill','ultLock','overheat','pulseCD'])if(u[k]>0)u[k]=Math.max(0,u[k]-dt);
 if(g.delay>0){g.delay-=dt;if(g.delay<=0)startPhase(g);return g}
 for(const p of g.players){if(!alive(p))continue;const i=inputs[p.user]||{};inputMove(p,i);let norm=Math.hypot(p.mx,p.my),speed=(p.role==='Tank'?188:p.role==='Assault'?224:205)*(p.slow>0?.60:1);let zone=g.zones.find(z=>dist(z,p)<z.r);if(zone&&zone.kind==='boost')speed*=1.25;if(zone&&zone.kind==='drag')speed*=.82;if(norm>.01){move(p,p.mx/Math.max(1,norm)*speed*dt,p.my/Math.max(1,norm)*speed*dt);p.facing=Math.atan2(p.my,p.mx)}if(zone&&zone.kind==='current')move(p,zone.dir*28*dt,0);p.stamina=Math.min(100,p.stamina+dt*22);p.heat=Math.max(0,p.heat-dt*(p.overheat>0?70:21));if(Number.isInteger(i.seq)&&i.seq>p.lastSeq){p.lastSeq=i.seq;try{command(g,p.user,i);p.lastError=''}catch(e){p.lastError=e.message}}if(i.fire===true&&!canUse(g,p,'strike'))fireWeapon(g,p,target(g,p));}
 if(g.mode==='preview'){for(const p of g.players){p.hp=p.maxHp;p.stamina=100;p.flux=100} }
 else {
  if(g.switchPad&&!g.keyReady){let pad=g.switchPad,p=g.players.find(p=>alive(p)&&dist(p,pad)<pad.r+p.r*.45);if(p){pad.charge=Math.min(1,pad.charge+dt*1.8);if(pad.charge>=1){g.keyReady=true;gain(p,12);p.shield=Math.min(p.maxHp*.30,p.shield+12);fx(g,'relay',pad.x,pad.y,pad.x,pad.y,'#fff49f','',.9,1);announce(g,'SWITCH ACTIVATED · RELAYS UNLOCKED',1.4)}}else pad.charge=Math.max(0,pad.charge-dt*.5);}
  for(const r of g.relays){if(!r.active)continue;let state=relayState(g,r);const p=g.players.find(p=>alive(p)&&dist(p,r)<r.r+p.r*.45);if(p&&state==='ready'){r.charge=Math.min(1,r.charge+dt*2.3);if(r.charge>=1){r.active=false;r.owner=p.user;p.captures++;g.captured++;gain(p,Math.max(12,24-(g.needed-2)*2));p.stamina=100;p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*(g.needed>4?.085:.105)));fx(g,'beam',r.x,r.y,g.enemies[0]?.x||480,g.enemies[0]?.y||270,r.color,'',.65,.48);fx(g,'relay',r.x,r.y,r.x,r.y,r.color,'',.95,.9);announce(g,'RELAY LINKED '+g.captured+' / '+g.needed,.85);}}else if(!p)r.charge=Math.max(0,r.charge-dt*.5);}
  if(g.mode==='duel'&&g.captured===g.needed){makeRelays(g,2);for(const p of g.players)p.stamina=100}
  if(g.mode!=='duel'&&g.phase==='relay'&&g.captured>=g.needed){g.phase='breach';g.exposure=0;g.projectiles=[];g.hazards=[];fx(g,'fracture',g.enemies[0].x,g.enemies[0].y,g.enemies[0].x,g.enemies[0].y,'#ffde8a','',1.15,1.35);announce(g,'SHIELD BROKEN · FINISH THE GUARDIAN',2.0)}
  if(g.mode!=='duel'&&g.stage>=9&&g.phase!=='transition'&&g.clock>=g.envAt){g.envAt=g.clock+Math.max(6.2,9-g.stage*.065);let p=g.players.filter(alive)[0],boss=g.enemies[0];if(p&&alive(boss)){let z=g.zones[Math.floor(g.clock)%g.zones.length];if(z){hazard(g,'blast',z.x,z.y,z.r+18,boss.power*.75,1.3,boss);let h=g.hazards.at(-1);if(h)h.effectColor=arenaMaps[g.map].color;announce(g,arenaMaps[g.map].terrainName.toUpperCase()+' · MOVE',.7)}}}
  for(const e of g.enemies)enemyTick(g,e,dt)
 }
 for(const f of g.fields){f.life-=dt;f.tick-=dt;const p=owner(g,f.src);if(p&&f.tick<=0){f.tick=.4;area(g,p,f,f.r,p.power*.22,u=>{u.slow=1;let a=angle(u,f);move(u,Math.cos(a)*22,Math.sin(a)*22)})}}g.fields=g.fields.filter(f=>f.life>0);
 for(const b of g.projectiles){b.life-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<-30||b.x>W+30||b.y<-30||b.y>H+30)b.life=0;const s=owner(g,b.src);if(!s||b.life<=0)continue;const targets=s.hero?opponents(g,s):g.players.filter(alive);for(const t of targets){if(b.hit.includes(t.id)||dist(b,t)>b.r+t.r)continue;b.hit.push(t.id);let d=hurt(g,t,b.power,s,{pierce:b.pierce>0});if(b.burn&&d){t.burn=b.burn;t.burnFrom=s.id;t.burnTick=.5}if(b.kind==='burst'){fx(g,'explosion',t.x,t.y,t.x,t.y,b.color,'',.5,.55);for(const u of targets)if(u!==t&&dist(u,t)<75)hurt(g,u,b.power*.45,s)}if(b.pierce>0)b.pierce--;else{b.life=0;break}}}
 g.projectiles=g.projectiles.filter(b=>b.life>0);
 for(const h of g.hazards){h.time-=dt;if(h.time<=0){let s=owner(g,h.src);for(const p of g.players)if(alive(p)&&(h.type==='laser'?(h.horizontal?Math.abs(p.y-h.y)<h.r+p.r:Math.abs(p.x-h.x)<h.r+p.r):dist(p,h)<h.r+p.r)){hurt(g,p,h.power,s)}if(h.type==='laser')fx(g,'beam',h.horizontal?0:h.x,h.horizontal?h.y:0,h.horizontal?W:h.x,h.horizontal?h.y:H,h.color,'',.40,1.05);else fx(g,'explosion',h.x,h.y,h.x,h.y,h.effectColor||h.color,'',.7,h.r/85)}}g.hazards=g.hazards.filter(h=>h.time>0);
 for(const u of [...g.players,...g.enemies])if(alive(u)&&u.burn>0){u.burn-=dt;u.burnTick-=dt;if(u.burnTick<=0){u.burnTick=.5;let p=owner(g,u.burnFrom);if(p)hurt(g,u,p.power*.13,p)}}
 if(g.mode!=='preview'){let ps=g.players.filter(alive);if(g.mode==='duel'&&ps.length<2){g.status=ps.length?'won':'lost';g.winner=ps[0]?.user||null}else if(!ps.length){g.status='lost'}else if(g.mode!=='duel'&&g.enemies[0]&&!alive(g.enemies[0])){if(g.wave>=g.totalWaves)g.status='won';else{g.wave++;g.phase='transition';g.delay=1.5;announce(g,'GUARDIAN DOWN · NEXT SECTOR',1.5)}}}
 g.rev++;return g
}
return {heroes,byId,texts:duelTexts,abilityInfo,weapons,weaponById,weaponStats,weaponCost,weaponRange,weaponEffects,recruitCost,forgeCost,stages,groups,difficulties,accountLevel,xpProgress,initial,migrate,stats,upgradeCost,action,reward,newGame,newPlayer,tick,command,canUse,opponents,copy,W,H,STEP,packReady,packRequirement,masteryCount,MAXFLUX,actionKinds,skillEffects,arenaMaps,puzzleInfo,puzzleFor,relayCount,relayState,rewardPreview,rewardFactors,payout};
});
