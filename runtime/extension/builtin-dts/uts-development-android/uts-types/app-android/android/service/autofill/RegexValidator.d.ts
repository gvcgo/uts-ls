import Parcelable from '../../../android/os/Parcelable';
import Validator from '../../../android/service/autofill/Validator';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Pattern from '../../../java/util/regex/Pattern';
import AutofillId from '../../../android/view/autofill/AutofillId';
import Parcel from '../../../android/os/Parcel';
export default class RegexValidator implements Validator, Parcelable {
    public static class: Class<RegexValidator>;
    public static CREATOR: Creator<any>;
    public constructor(param0: AutofillId, param1: Pattern);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
