import ClipData from '../../android/content/ClipData';
import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Uri from '../../android/net/Uri';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class ContentInfo implements Parcelable {
    public static class: Class<ContentInfo>;
    public static CREATOR: Creator<any>;
    public static SOURCE_INPUT_METHOD: number;
    public static SOURCE_PROCESS_TEXT: number;
    public static SOURCE_CLIPBOARD: number;
    public static FLAG_CONVERT_TO_PLAIN_TEXT: number;
    public static SOURCE_APP: number;
    public static SOURCE_DRAG_AND_DROP: number;
    public static SOURCE_AUTOFILL: number;
    public toString(): string;
    public getSource(): number;
    public getExtras(): Bundle;
    public getClip(): ClipData;
    public describeContents(): number;
    public getLinkUri(): Uri;
    public getFlags(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
