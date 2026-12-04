import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class GetWalletCardsRequest implements Parcelable {
    public static class: Class<GetWalletCardsRequest>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public getCardHeightPx(): number;
    public getIconSizePx(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCardWidthPx(): number;
    public getMaxCards(): number;
    public describeContents(): number;
}
