import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import IBinder from '../../android/os/IBinder';
import Parcel from '../../android/os/Parcel';
import Message from '../../android/os/Message';
import Handler from '../../android/os/Handler';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Messenger implements Parcelable {
    public static class: Class<Messenger>;
    public static CREATOR: Creator<any>;
    public constructor(param0: IBinder);
    public constructor(param0: Handler);
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getBinder(): IBinder;
    public describeContents(): number;
    public send(param0: Message): void;
    public hashCode(): number;
    public static writeMessengerOrNullToParcel(param0: Messenger, param1: Parcel): void;
    public static readMessengerOrNullFromParcel(param0: Parcel): Messenger;
}
