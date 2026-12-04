import Stub from '../../../../android/support/v4/app/INotificationSideChannel/Stub';
import IInterface from '../../../../android/os/IInterface';
import Notification from '../../../../android/app/Notification';
import Default from '../../../../android/support/v4/app/INotificationSideChannel/Default';
import Class from '../../../../java/lang/Class';
export default interface INotificationSideChannel extends IInterface {
    static Stub: typeof Stub;
    static Default: typeof Default;
    cancel(param0: string, param1: number, param2: string): void;
    notify(param0: string, param1: number, param2: string, param3: Notification): void;
    cancelAll(param0: string): void;
}
