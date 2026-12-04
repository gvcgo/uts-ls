import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import IllegalArgumentException from '../../../../java/lang/IllegalArgumentException';
import Parcel from '../../../../android/os/Parcel';
export default class ValidationFailedException extends IllegalArgumentException implements Parcelable {
    public static class: Class<ValidationFailedException>;
    public static ERROR_UNKNOWN: number;
    public static CREATOR: Creator<any>;
    public static ERROR_COMBINED_FREEZE_PERIOD_TOO_LONG: number;
    public static ERROR_COMBINED_FREEZE_PERIOD_TOO_CLOSE: number;
    public static ERROR_DUPLICATE_OR_OVERLAP: number;
    public static ERROR_NEW_FREEZE_PERIOD_TOO_LONG: number;
    public static ERROR_NEW_FREEZE_PERIOD_TOO_CLOSE: number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getErrorCode(): number;
    public describeContents(): number;
}
