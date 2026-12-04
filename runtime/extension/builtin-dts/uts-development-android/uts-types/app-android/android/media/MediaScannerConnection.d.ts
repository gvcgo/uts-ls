import Context from '../../android/content/Context';
import MediaScannerConnectionClient from '../../android/media/MediaScannerConnection/MediaScannerConnectionClient';
import ComponentName from '../../android/content/ComponentName';
import OnScanCompletedListener from '../../android/media/MediaScannerConnection/OnScanCompletedListener';
import ServiceConnection from '../../android/content/ServiceConnection';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class MediaScannerConnection implements ServiceConnection {
    public static class: Class<MediaScannerConnection>;
    static OnScanCompletedListener: typeof OnScanCompletedListener;
    static MediaScannerConnectionClient: typeof MediaScannerConnectionClient;
    public constructor(param0: Context, param1: MediaScannerConnectionClient);
    public isConnected(): boolean;
    public onServiceDisconnected(param0: ComponentName): void;
    public disconnect(): void;
    public onServiceConnected(param0: ComponentName, param1: IBinder): void;
    public connect(): void;
    public scanFile(param0: string, param1: string): void;
    public static scanFile(param0: Context, param1: string[], param2: string[], param3: OnScanCompletedListener): void;
}
