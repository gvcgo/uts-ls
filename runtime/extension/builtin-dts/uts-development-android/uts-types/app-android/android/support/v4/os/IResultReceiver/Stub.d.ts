import Binder from '../../../../../android/os/Binder';
import IResultReceiver from '../../../../../android/support/v4/os/IResultReceiver';
import Class from '../../../../../java/lang/Class';
import Parcel from '../../../../../android/os/Parcel';
import IBinder from '../../../../../android/os/IBinder';
export default class Stub extends Binder implements IResultReceiver {
    public static class: Class<Stub>;
    public static TRANSACTION_send: number;
    public constructor();
    public onTransact(param0: number, param1: Parcel, param2: Parcel, param3: number): boolean;
    public asBinder(): IBinder;
    public static getDefaultImpl(): IResultReceiver;
    public static setDefaultImpl(param0: IResultReceiver): boolean;
    public static asInterface(param0: IBinder): IResultReceiver;
}
