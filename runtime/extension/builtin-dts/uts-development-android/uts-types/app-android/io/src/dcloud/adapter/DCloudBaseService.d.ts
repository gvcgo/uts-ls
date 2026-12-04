import Service from '../../../../android/app/Service';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import IBinder from '../../../../android/os/IBinder';
export default class DCloudBaseService extends Service implements io.dcloud.common.DHInterface.IReflectAble {
    public static class: Class<DCloudBaseService>;
    public that: Service;
    public constructor();
    public onCreateImpl(): void;
    public onDestroyImpl(): void;
    public onDestroy(): void;
    public onCreate(): void;
    public onBindImpl(param0: Intent): IBinder;
    public onStartCommand(param0: Intent, param1: number, param2: number): number;
    public onStartCommandImpl(param0: Intent, param1: number, param2: number): number;
    public onBind(param0: Intent): IBinder;
}
