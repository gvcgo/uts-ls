import Parcelable from '../../../android/os/Parcelable';
import InputConnection from '../../../android/view/inputmethod/InputConnection';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import IBinder from '../../../android/os/IBinder';
export default class InputBinding implements Parcelable {
    public static class: Class<InputBinding>;
    public static CREATOR: Creator<any>;
    public constructor(param0: InputConnection, param1: InputBinding);
    public constructor(param0: InputConnection, param1: IBinder, param2: number, param3: number);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getConnection(): InputConnection;
    public getPid(): number;
    public getConnectionToken(): IBinder;
    public getUid(): number;
    public describeContents(): number;
}
