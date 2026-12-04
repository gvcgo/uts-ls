import Parcelable from '../../../android/os/Parcelable';
import Uri from '../../../android/net/Uri';
import ClipDescription from '../../../android/content/ClipDescription';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class InputContentInfo implements Parcelable {
    public static class: Class<InputContentInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Uri, param1: ClipDescription, param2: Uri);
    public constructor(param0: Uri, param1: ClipDescription);
    public getContentUri(): Uri;
    public getDescription(): ClipDescription;
    public writeToParcel(param0: Parcel, param1: number): void;
    public releasePermission(): void;
    public requestPermission(): void;
    public describeContents(): number;
    public getLinkUri(): Uri;
}
