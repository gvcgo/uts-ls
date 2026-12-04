import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ProviderProperties implements Parcelable {
    public static class: Class<ProviderProperties>;
    public static CREATOR: Creator<any>;
    public static POWER_USAGE_MEDIUM: number;
    public static ACCURACY_FINE: number;
    public static ACCURACY_COARSE: number;
    public static POWER_USAGE_HIGH: number;
    public static POWER_USAGE_LOW: number;
    public toString(): string;
    public hasSatelliteRequirement(): boolean;
    public equals(param0: Object): boolean;
    public hasSpeedSupport(): boolean;
    public describeContents(): number;
    public hasBearingSupport(): boolean;
    public hasCellRequirement(): boolean;
    public hasNetworkRequirement(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hasMonetaryCost(): boolean;
    public getPowerUsage(): number;
    public getAccuracy(): number;
    public hasAltitudeSupport(): boolean;
    public hashCode(): number;
}
