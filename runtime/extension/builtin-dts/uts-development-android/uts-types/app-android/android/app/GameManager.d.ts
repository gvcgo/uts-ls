import Class from '../../java/lang/Class';
export default class GameManager {
    public static class: Class<GameManager>;
    public static GAME_MODE_STANDARD: number;
    public static GAME_MODE_UNSUPPORTED: number;
    public static GAME_MODE_PERFORMANCE: number;
    public static GAME_MODE_BATTERY: number;
    public constructor();
    public getGameMode(): number;
}
