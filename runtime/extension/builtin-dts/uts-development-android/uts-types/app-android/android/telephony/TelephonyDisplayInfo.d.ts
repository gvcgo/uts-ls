import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class TelephonyDisplayInfo implements Parcelable {
    public static class: Class<TelephonyDisplayInfo>;
    public static OVERRIDE_NETWORK_TYPE_NR_ADVANCED: number;
    public static CREATOR: Creator<any>;
    public static OVERRIDE_NETWORK_TYPE_NR_NSA: number;
    public static OVERRIDE_NETWORK_TYPE_NONE: number;
    public static OVERRIDE_NETWORK_TYPE_LTE_CA: number;
    public static OVERRIDE_NETWORK_TYPE_LTE_ADVANCED_PRO: number;
    public static OVERRIDE_NETWORK_TYPE_NR_NSA_MMWAVE: number;
    public constructor();
    public getNetworkType(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getOverrideNetworkType(): number;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
