import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TranslationRequestValue implements Parcelable {
    public static class: Class<TranslationRequestValue>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getText(): CharSequence;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
    public static forText(param0: CharSequence): TranslationRequestValue;
}
