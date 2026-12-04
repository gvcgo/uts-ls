import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Account from '../../android/accounts/Account';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class PeriodicSync implements Parcelable {
    public static class: Class<PeriodicSync>;
    public extras: Bundle;
    public period: number;
    public authority: string;
    public account: Account;
    public static CREATOR: Creator<any>;
    public constructor(param0: Account, param1: string, param2: Bundle, param3: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
