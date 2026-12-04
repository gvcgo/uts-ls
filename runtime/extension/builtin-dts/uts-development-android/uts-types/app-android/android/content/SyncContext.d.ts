import SyncResult from '../../android/content/SyncResult';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class SyncContext {
    public static class: Class<SyncContext>;
    public constructor();
    public onFinished(param0: SyncResult): void;
    public getSyncContextBinder(): IBinder;
}
