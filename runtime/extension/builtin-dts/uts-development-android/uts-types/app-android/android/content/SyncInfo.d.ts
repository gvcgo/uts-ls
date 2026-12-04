import Parcelable from '../../android/os/Parcelable';
import Account from '../../android/accounts/Account';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SyncInfo implements Parcelable {
    public static class: Class<SyncInfo>;
    public startTime: number;
    public authority: string;
    public account: Account;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
