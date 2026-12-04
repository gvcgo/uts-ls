import INotificationSideChannel from '../../../../../android/support/v4/app/INotificationSideChannel';
import Notification from '../../../../../android/app/Notification';
import Class from '../../../../../java/lang/Class';
import IBinder from '../../../../../android/os/IBinder';
export default class Default implements INotificationSideChannel {
    public static class: Class<Default>;
    public constructor();
    public cancel(param0: string, param1: number, param2: string): void;
    public asBinder(): IBinder;
    public notify(param0: string, param1: number, param2: string, param3: Notification): void;
    public cancelAll(param0: string): void;
}
