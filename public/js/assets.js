/**
 * Shadow Land - Asset Registry v3.0
 * 경로 문제 해결: location.origin 기반 절대 경로 자동 계산
 */

// 현재 페이지 기준 images/ 경로 (상대 경로)
// express.static('public/')이 game.html과 images/ 를 같은 수준에서 서빙
function _p(rel) {
  return rel;
}

const ASSETS = {
  monsters: {
    wolf:           _p('images/icons/monster_wolf.png'),
    ghost:          _p('images/icons/monster_ghost.png'),
    fire_spirit:    _p('images/icons/monster_fire_spirit.png'),
    zombie:         _p('images/icons/monster_zombie.png'),
    eagle:          _p('images/icons/monster_eagle.png'),
    venom_spider:   _p('images/icons/monster_venom_spider.png'),
    blood_bat:      _p('images/icons/monster_blood_bat.png'),
    ice_wraith:     _p('images/icons/monster_ice_wraith.png'),
    skeleton_knight:_p('images/icons/monster_skeleton_knight.png'),
    shadow_wraith:  _p('images/icons/monster_shadow_wraith.png'),
    dark_treant:    _p('images/icons/monster_dark_treant.png'),
    crystal_golem:  _p('images/icons/monster_crystal_golem.png'),
    dark_dragon:    _p('images/icons/monster_dark_dragon.png'),
    void_titan:     _p('images/icons/monster_void_titan.png'),
  },
  gimmicks: {
    chest:        _p('images/icons/gimmick_chest.png'),
    alchemy_pot:  _p('images/icons/gimmick_alchemy.png'),
    altar:        _p('images/icons/gimmick_altar.png'),
    portal:       _p('images/icons/gimmick_portal.png'),
    passage:      _p('images/icons/gimmick_passage.png'),
    cursed_stone: _p('images/icons/gimmick_curse.png'),
    magic_scroll: _p('images/icons/gimmick_scroll.png'),
    ancient_idol: _p('images/icons/gimmick_idol.png'),
    dark_mirror:  _p('images/icons/gimmick_dark_mirror.png'),
    sanctuary:    _p('images/icons/gimmick_sanctuary.png'),
    dragon_egg:   _p('images/icons/gimmick_dragon_egg.png'),
  },
  roles: {
    citizen: _p('images/icons/role_citizen.png'),
    tanker:  _p('images/icons/role_tanker.png'),
    healer:  _p('images/icons/role_healer.png'),
    mafia:   _p('images/icons/role_mafia.png'),
    spy:     _p('images/icons/role_spy.png'),
  },
  stats: {
    attack:  _p('images/icons/stat_attack.png'),
    defense: _p('images/icons/stat_defense.png'),
  },
  status: {
    buff:    _p('images/icons/status_buff.png'),
    debuff:  _p('images/icons/status_debuff.png'),
    dead:    _p('images/icons/status_dead.png'),
    danger:  _p('images/icons/status_danger.png'),
    victory: _p('images/icons/status_victory.png'),
    camera:  _p('images/icons/status_camera.png'),
  },
  evidence: {
    card:         _p('images/icons/evidence_card.png'),
    shadow_print: _p('images/icons/evidence_card.png'),
    black_dagger: _p('images/icons/evidence_card.png'),
    blood_letter: _p('images/icons/evidence_card.png'),
    dark_emblem:  _p('images/icons/evidence_card.png'),
    spy_lens:     _p('images/icons/evidence_card.png'),
    ghost_trace:  _p('images/icons/evidence_card.png'),
    golden_coin:  _p('images/icons/evidence_card.png'),
    holy_relic:   _p('images/icons/evidence_card.png'),
    strange_map:  _p('images/icons/evidence_card.png'),
    cursed_ring:  _p('images/icons/evidence_card.png'),
  },
  effects: {
    combat_clash: _p('images/effects/combat_clash.png'),
    zone_warning: _p('images/effects/zone_warning.png'),
    zone_closure: _p('images/effects/zone_closure.png'),
  },
  ui: {
    duel_bg:     _p('images/ui/duel_bg.png'),
    gameover_bg: _p('images/ui/gameover_bg.png'),
    lobby_bg:    _p('images/ui/lobby_bg.png'),
  },
  terrain: {
    plains:         _p('images/terrain_plains.png'),
    forest:         _p('images/terrain_forest.png'),
    hills:          _p('images/terrain_hills.png'),
    cave:           _p('images/terrain_cave.png'),
    swamp:          _p('images/terrain_swamp.png'),
    village:        _p('images/terrain_village.png'),
    lava:           _p('images/terrain_lava.png'),
    temple:         _p('images/terrain_temple.png'),
    mine:           _p('images/terrain_mine.png'),
    tundra:         _p('images/terrain_tundra.png'),
    desert:         _p('images/terrain_desert.png'),
    fortress:       _p('images/terrain_fortress.png'),
    graveyard:      _p('images/terrain_graveyard.png'),
    coast:          _p('images/terrain_coast.png'),
    mountain:       _p('images/terrain_mountain.png'),
    sky_island:     _p('images/terrain_sky_island.png'),
    bamboo_forest:  _p('images/terrain_bamboo_forest.png'),
    ruins:          _p('images/terrain_ruins.png'),
    ashland:        _p('images/terrain_ashland.png'),
    haunted_marsh:  _p('images/terrain_haunted_marsh.png'),
    crystal_cavern: _p('images/terrain_crystal_cavern.png'),
    blood_arena:    _p('images/terrain_blood_arena.png'),
    abyss:          _p('images/terrain_abyss.png'),
    dragon_lair:    _p('images/terrain_dragon_lair.png'),
  },
  characters: {
    citizen: _p('images/char_citizen.png'),
    tanker:  _p('images/char_tanker.png'),
    healer:  _p('images/char_healer.png'),
    mafia:   _p('images/char_mafia.png'),
    spy:     _p('images/char_spy.png'),
  },
};

function getMonsterIcon(id)   { return ASSETS.monsters[id]  || null; }
function getGimmickIcon(id) {
  // 별칭 매핑 (서버 type/id → assets 키)
  const aliases = {
    alchemy:      'alchemy_pot',
    curse:        'cursed_stone',
    cursed_stone: 'cursed_stone',
    magic_scroll: 'magic_scroll',
    ancient_idol: 'ancient_idol',
    dark_mirror:  'dark_mirror',
    dragon_egg:   'dragon_egg',
    sanctuary:    'sanctuary',
  };
  return ASSETS.gimmicks[aliases[id] || id] || null;
}
function getRoleIcon(role)       { return ASSETS.roles[role]      || null; }
function getCharacterImage(role) { return ASSETS.characters[role] || ASSETS.characters.citizen; }
function getTerrainImage(type)   { return ASSETS.terrain[type]    || ASSETS.terrain.plains; }
function getEvidenceIcon(id)     { return ASSETS.evidence[id]     || ASSETS.evidence.card; }
function getMonsterGrade(m) {
  if (m.isBoss)    return { label:'👑 보스',     color:'#e63946' };
  if (m.isMidBoss) return { label:'💥 중간보스', color:'#ff8040' };
  if (m.isElite)   return { label:'⭐ 엘리트',  color:'#9b5de5' };
  return null;
}

// 전역 노출
window.ASSETS            = ASSETS;
window.getMonsterIcon    = getMonsterIcon;
window.getGimmickIcon    = getGimmickIcon;
window.getRoleIcon       = getRoleIcon;
window.getCharacterImage = getCharacterImage;
window.getTerrainImage   = getTerrainImage;
window.getEvidenceIcon   = getEvidenceIcon;
window.getMonsterGrade   = getMonsterGrade;
