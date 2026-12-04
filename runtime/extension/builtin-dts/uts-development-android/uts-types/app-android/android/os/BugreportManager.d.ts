import BugreportCallback from '../../android/os/BugreportManager/BugreportCallback';
import ParcelFileDescriptor from '../../android/os/ParcelFileDescriptor';
import Executor from '../../java/util/concurrent/Executor';
import Class from '../../java/lang/Class';
export default class BugreportManager {
    public static class: Class<BugreportManager>;
    static BugreportCallback: typeof BugreportCallback;
    public constructor();
    public cancelBugreport(): void;
    public startConnectivityBugreport(param0: ParcelFileDescriptor, param1: Executor, param2: BugreportCallback): void;
}
