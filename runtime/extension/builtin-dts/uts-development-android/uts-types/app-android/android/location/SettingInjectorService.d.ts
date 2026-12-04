import Context from '../../android/content/Context';
import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class SettingInjectorService extends Service {
    public static class: Class<SettingInjectorService>;
    public static ATTRIBUTES_NAME: string;
    public static ACTION_SERVICE_INTENT: string;
    public static META_DATA_NAME: string;
    public static ACTION_INJECTED_SETTING_CHANGED: string;
    public constructor(param0: string);
    protected onGetSummary(): string;
    public onStartCommand(param0: Intent, param1: number, param2: number): number;
    protected onGetEnabled(): boolean;
    public onStart(param0: Intent, param1: number): void;
    public onBind(param0: Intent): IBinder;
    public static refreshSettings(param0: Context): void;
}
