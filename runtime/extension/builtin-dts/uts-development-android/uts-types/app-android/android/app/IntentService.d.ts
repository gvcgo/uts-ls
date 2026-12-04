import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class IntentService extends Service {
    public static class: Class<IntentService>;
    public constructor(param0: string);
    public setIntentRedelivery(param0: boolean): void;
    public onDestroy(): void;
    public onCreate(): void;
    public onStartCommand(param0: Intent, param1: number, param2: number): number;
    protected onHandleIntent(param0: Intent): void;
    public onStart(param0: Intent, param1: number): void;
    public onBind(param0: Intent): IBinder;
}
