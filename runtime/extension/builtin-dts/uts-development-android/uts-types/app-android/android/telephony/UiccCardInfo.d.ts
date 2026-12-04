import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class UiccCardInfo implements Parcelable {
    public static class: Class<UiccCardInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getSlotIndex(): number;
    public equals(param0: Object): boolean;
    public getIccId(): string;
    public isRemovable(): boolean;
    public describeContents(): number;
    public getCardId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public isEuicc(): boolean;
    public getEid(): string;
    public hashCode(): number;
}
