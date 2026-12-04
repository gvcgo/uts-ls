import Throwable from '../../java/lang/Throwable';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import SecurityException from '../../java/lang/SecurityException';
import PendingIntent from '../../android/app/PendingIntent';
import Parcel from '../../android/os/Parcel';
export default class AuthenticationRequiredException extends SecurityException implements Parcelable {
    public static class: Class<AuthenticationRequiredException>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Throwable, param1: PendingIntent);
    public getUserAction(): PendingIntent;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
