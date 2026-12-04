import Parcelable from '../../../../android/os/Parcelable';
import Uri from '../../../../android/net/Uri';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class TriggerContentUri implements Parcelable {
    public static class: Class<TriggerContentUri>;
    public static CREATOR: Creator<any>;
    public static FLAG_NOTIFY_FOR_DESCENDANTS: number;
    public constructor(param0: Uri, param1: number);
    public getUri(): Uri;
    public equals(param0: Object): boolean;
    public getFlags(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
