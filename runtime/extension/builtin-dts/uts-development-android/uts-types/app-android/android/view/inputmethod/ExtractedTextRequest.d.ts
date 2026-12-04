import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ExtractedTextRequest implements Parcelable {
    public static class: Class<ExtractedTextRequest>;
    public token: number;
    public hintMaxChars: number;
    public flags: number;
    public hintMaxLines: number;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
