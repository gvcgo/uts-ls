import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SimAccount implements Parcelable {
    public static class: Class<SimAccount>;
    public static SDN_EF_TYPE: number;
    public static CREATOR: Creator<any>;
    public static FDN_EF_TYPE: number;
    public static UNKNOWN_EF_TYPE: number;
    public static ADN_EF_TYPE: number;
    public constructor();
    public equals(param0: Object): boolean;
    public getAccountType(): string;
    public getSimSlotIndex(): number;
    public describeContents(): number;
    public getAccountName(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getEfType(): number;
    public hashCode(): number;
}
