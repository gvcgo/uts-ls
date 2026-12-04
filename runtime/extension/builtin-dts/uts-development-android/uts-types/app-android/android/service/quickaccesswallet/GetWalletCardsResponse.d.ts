import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class GetWalletCardsResponse implements Parcelable {
    public static class: Class<GetWalletCardsResponse>;
    public static CREATOR: Creator<any>;
    public constructor(param0: List<any>, param1: number);
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getWalletCards(): List<any>;
    public getSelectedIndex(): number;
}
