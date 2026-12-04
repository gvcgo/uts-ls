import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import Icon from '../../../android/graphics/drawable/Icon';
import Parcel from '../../../android/os/Parcel';
import Builder from '../../../android/service/quickaccesswallet/WalletCard/Builder';
export default class WalletCard implements Parcelable {
    public static class: Class<WalletCard>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getCardId(): string;
    public getCardIcon(): Icon;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCardLabel(): CharSequence;
    public getContentDescription(): CharSequence;
    public getPendingIntent(): PendingIntent;
    public describeContents(): number;
    public getCardImage(): Icon;
}
