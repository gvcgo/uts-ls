import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class WalletServiceEvent implements Parcelable {
    public static class: Class<WalletServiceEvent>;
    public static TYPE_NFC_PAYMENT_STARTED: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: number);
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getEventType(): number;
}
