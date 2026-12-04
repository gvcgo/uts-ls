import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SelectWalletCardRequest implements Parcelable {
    public static class: Class<SelectWalletCardRequest>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string);
    public getCardId(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
