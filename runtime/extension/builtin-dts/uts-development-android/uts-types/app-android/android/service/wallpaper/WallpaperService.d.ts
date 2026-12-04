import PrintWriter from '../../../java/io/PrintWriter';
import FileDescriptor from '../../../java/io/FileDescriptor';
import Service from '../../../android/app/Service';
import Engine from '../../../android/service/wallpaper/WallpaperService/Engine';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class WallpaperService extends Service {
    public static class: Class<WallpaperService>;
    public static SERVICE_INTERFACE: string;
    public static SERVICE_META_DATA: string;
    public constructor();
    public onDestroy(): void;
    public onCreateEngine(): Engine;
    public onCreate(): void;
    protected dump(param0: FileDescriptor, param1: PrintWriter, param2: string[]): void;
    public onBind(param0: Intent): IBinder;
}
