import Throwable from '../../java/lang/Throwable';
import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Uri from '../../android/net/Uri';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Integer from '../../java/lang/Integer';
import Parcel from '../../android/os/Parcel';
export default class ContentProviderResult implements Parcelable {
    public static class: Class<ContentProviderResult>;
    public count: Integer;
    public exception: Throwable;
    public extras: Bundle;
    public uri: Uri;
    public static CREATOR: Creator<any>;
    public constructor(param0: number);
    public constructor(param0: Parcel);
    public constructor(param0: Uri);
    public constructor(param0: Bundle);
    public constructor(param0: Throwable);
    public toString(): string;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
