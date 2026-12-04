import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class CameraPrewarmService extends Service {
    public static class: Class<CameraPrewarmService>;
    public constructor();
    public onPrewarm(): void;
    public onBind(param0: Intent): IBinder;
    public onUnbind(param0: Intent): boolean;
    public onCooldown(param0: boolean): void;
}
