/**
 * Game constants for decoupled component interaction.
 */
export const SCENE_NAMES = {
    LOADING: 'loading',
    MAIN_MENU: 'main_menu',
    GAMEPLAY: 'gameplay'
};

export const CHARACTER_STATES = {
    IDLE: 'idle',
    WALKING: 'walking',
    RUNNING: 'running',
    JUMPING: 'jumping',
    FALLING: 'falling',
    ATTACKING: 'attacking',
    HIT: 'hit',
    DEAD: 'dead'
};

export const INPUT_ACTIONS = {
    MOVE_LEFT: 'move_left',
    MOVE_RIGHT: 'move_right',
    JUMP: 'jump',
    ATTACK: 'attack',
    SKILL_X: 'skill_x',
    SKILL_Y: 'skill_y',
    SKILL_Z: 'skill_z'
};

export const EVENTS = {
    // Scene Events
    SCENE_CHANGE_REQUEST: 'scene:change_request',
    SCENE_CHANGED: 'scene:changed',
    SCENE_LOAD_PROGRESS: 'scene:load_progress',

    // Game Loop Events
    PAUSE_TOGGLE: 'game:pause_toggle',
    PAUSED: 'game:paused',
    RESUMED: 'game:resumed',

    // Input Events
    INPUT_PRESSED: 'input:pressed',
    INPUT_RELEASED: 'input:released',

    // Player Status Events
    PLAYER_HP_CHANGED: 'player:hp_changed',
    PLAYER_OVERHEAT_CHANGED: 'player:overheat_changed',
    PLAYER_OVERHEATED: 'player:overheated',
    PLAYER_COOLDOWN_ACTIVE: 'player:cooldown_active',

    // UI Events
    UI_ACTION_TRIGGERED: 'ui:action_triggered'
};
