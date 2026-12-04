import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Icon from '../../../android/graphics/drawable/Icon';
import Parcel from '../../../android/os/Parcel';
export default class GetWalletCardsError implements Parcelable {
    public static class: Class<GetWalletCardsError>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Icon, param1: CharSequence);
    public getMessage(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getIcon(): Icon;
    public describeContents(): number;
}
