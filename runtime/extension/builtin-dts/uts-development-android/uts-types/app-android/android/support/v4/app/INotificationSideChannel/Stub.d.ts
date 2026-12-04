import Binder from '../../../../../android/os/Binder';
import INotificationSideChannel from '../../../../../android/support/v4/app/INotificationSideChannel';
import Class from '../../../../../java/lang/Class';
import Parcel from '../../../../../android/os/Parcel';
import IBinder from '../../../../../android/os/IBinder';
export default class Stub extends Binder implements INotificationSideChannel {
    public static class: Class<Stub>;
    public static TRANSACTION_notify: number;
    public static TRANSACTION_cancel: number;
    public static TRANSACTION_cancelAll: number;
    public constructor();
    public onTransact(param0: number, param1: Parcel, param2: Parcel, param3: number): boolean;
    public asBinder(): IBinder;
    public static getDefaultImpl(): INotificationSideChannel;
    public static setDefaultImpl(param0: INotificationSideChannel): boolean;
    public static asInterface(param0: IBinder): INotificationSideChannel;
}
