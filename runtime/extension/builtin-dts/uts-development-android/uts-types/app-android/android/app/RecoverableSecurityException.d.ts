import Throwable from '../../java/lang/Throwable';
import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import RemoteAction from '../../android/app/RemoteAction';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import SecurityException from '../../java/lang/SecurityException';
import Parcel from '../../android/os/Parcel';
export default class RecoverableSecurityException extends SecurityException implements Parcelable {
    public static class: Class<RecoverableSecurityException>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Throwable, param1: CharSequence, param2: RemoteAction);
    public getUserMessage(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getUserAction(): RemoteAction;
    public describeContents(): number;
}
