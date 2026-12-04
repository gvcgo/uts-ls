import IResultReceiver from '../../../../../android/support/v4/os/IResultReceiver';
import Bundle from '../../../../../android/os/Bundle';
import Class from '../../../../../java/lang/Class';
import IBinder from '../../../../../android/os/IBinder';
export default class Default implements IResultReceiver {
    public static class: Class<Default>;
    public constructor();
    public send(param0: number, param1: Bundle): void;
    public asBinder(): IBinder;
}
