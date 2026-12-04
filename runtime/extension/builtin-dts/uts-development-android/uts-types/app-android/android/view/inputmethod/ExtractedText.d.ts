import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ExtractedText implements Parcelable {
    public static class: Class<ExtractedText>;
    public text: CharSequence;
    public partialStartOffset: number;
    public selectionEnd: number;
    public selectionStart: number;
    public flags: number;
    public partialEndOffset: number;
    public startOffset: number;
    public hint: CharSequence;
    public static FLAG_SELECTING: number;
    public static CREATOR: Creator<any>;
    public static FLAG_SINGLE_LINE: number;
    public constructor();
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
