import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Pattern from '../../../java/util/regex/Pattern';
import Sanitizer from '../../../android/service/autofill/Sanitizer';
import Parcel from '../../../android/os/Parcel';
export default class TextValueSanitizer implements Sanitizer, Parcelable {
    public static class: Class<TextValueSanitizer>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Pattern, param1: string);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
