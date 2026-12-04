import PhoneAccountHandle from '../../android/telecom/PhoneAccountHandle';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class PhoneAccountSuggestion implements Parcelable {
    public static class: Class<PhoneAccountSuggestion>;
    public static CREATOR: Creator<any>;
    public static REASON_FREQUENT: number;
    public static REASON_INTRA_CARRIER: number;
    public static REASON_USER_SET: number;
    public static REASON_NONE: number;
    public static REASON_OTHER: number;
    public constructor(param0: PhoneAccountHandle, param1: number, param2: boolean);
    public equals(param0: Object): boolean;
    public getPhoneAccountHandle(): PhoneAccountHandle;
    public describeContents(): number;
    public getReason(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public shouldAutoSelect(): boolean;
    public hashCode(): number;
}
