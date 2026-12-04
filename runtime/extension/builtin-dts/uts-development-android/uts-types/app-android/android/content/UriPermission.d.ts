import Parcelable from '../../android/os/Parcelable';
import Uri from '../../android/net/Uri';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class UriPermission implements Parcelable {
    public static class: Class<UriPermission>;
    public static CREATOR: Creator<any>;
    public static INVALID_TIME: number;
    public constructor();
    public toString(): string;
    public getUri(): Uri;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPersistedTime(): number;
    public isReadPermission(): boolean;
    public describeContents(): number;
    public isWritePermission(): boolean;
}
