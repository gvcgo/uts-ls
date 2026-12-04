import Transformation from '../../../android/service/autofill/Transformation';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import DateFormat from '../../../android/icu/text/DateFormat';
import Class from '../../../java/lang/Class';
import AutofillId from '../../../android/view/autofill/AutofillId';
import Parcel from '../../../android/os/Parcel';
export default class DateTransformation implements Transformation, Parcelable {
    public static class: Class<DateTransformation>;
    public static CREATOR: Creator<any>;
    public constructor(param0: AutofillId, param1: DateFormat);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
