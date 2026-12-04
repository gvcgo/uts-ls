import Parcelable from '../../../android/os/Parcelable';
import Uri from '../../../android/net/Uri';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FileInfo implements Parcelable {
    public static class: Class<FileInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getUri(): Uri;
    public equals(param0: Object): boolean;
    public getMimeType(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
