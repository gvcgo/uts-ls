import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class AccountAuthenticatorResponse implements Parcelable {
    public static class: Class<AccountAuthenticatorResponse>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public onResult(param0: Bundle): void;
    public onRequestContinued(): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public onError(param0: number, param1: string): void;
    public describeContents(): number;
}
