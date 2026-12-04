import LocalTime from '../../java/time/LocalTime';
import Class from '../../java/lang/Class';
export default class UiModeManager {
    public static class: Class<UiModeManager>;
    public static ACTION_ENTER_DESK_MODE: string;
    public static ENABLE_CAR_MODE_ALLOW_SLEEP: number;
    public static ACTION_EXIT_CAR_MODE: string;
    public static ENABLE_CAR_MODE_GO_CAR_HOME: number;
    public static ACTION_EXIT_DESK_MODE: string;
    public static MODE_NIGHT_NO: number;
    public static MODE_NIGHT_YES: number;
    public static MODE_NIGHT_AUTO: number;
    public static DISABLE_CAR_MODE_GO_HOME: number;
    public static MODE_NIGHT_CUSTOM: number;
    public static ACTION_ENTER_CAR_MODE: string;
    public constructor();
    public setCustomNightModeEnd(param0: LocalTime): void;
    public setApplicationNightMode(param0: number): void;
    public disableCarMode(param0: number): void;
    public getCurrentModeType(): number;
    public setNightMode(param0: number): void;
    public setCustomNightModeStart(param0: LocalTime): void;
    public getCustomNightModeStart(): LocalTime;
    public getCustomNightModeEnd(): LocalTime;
    public getNightMode(): number;
    public enableCarMode(param0: number): void;
}
