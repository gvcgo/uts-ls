import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import DateFormat from '../../../android/icu/text/DateFormat';
import Class from '../../../java/lang/Class';
import Sanitizer from '../../../android/service/autofill/Sanitizer';
import Parcel from '../../../android/os/Parcel';
export default class DateValueSanitizer implements Sanitizer, Parcelable {
    public static class: Class<DateValueSanitizer>;
    public static CREATOR: Creator<any>;
    public constructor(param0: DateFormat);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
