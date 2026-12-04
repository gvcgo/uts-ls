import Parcelable from '../../../android/os/Parcelable';
import Validator from '../../../android/service/autofill/Validator';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import AutofillId from '../../../android/view/autofill/AutofillId';
import Parcel from '../../../android/os/Parcel';
export default class LuhnChecksumValidator implements Validator, Parcelable {
    public static class: Class<LuhnChecksumValidator>;
    public static CREATOR: Creator<any>;
    public constructor(param0: AutofillId[]);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
