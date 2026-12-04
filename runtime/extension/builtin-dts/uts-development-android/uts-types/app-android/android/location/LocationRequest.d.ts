import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class LocationRequest implements Parcelable {
    public static class: Class<LocationRequest>;
    public static CREATOR: Creator<any>;
    public static QUALITY_LOW_POWER: number;
    public static PASSIVE_INTERVAL: number;
    public static QUALITY_BALANCED_POWER_ACCURACY: number;
    public static QUALITY_HIGH_ACCURACY: number;
    public getMinUpdateDistanceMeters(): number;
    public getQuality(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getMinUpdateIntervalMillis(): number;
    public describeContents(): number;
    public getMaxUpdates(): number;
    public getIntervalMillis(): number;
    public getDurationMillis(): number;
    public getMaxUpdateDelayMillis(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
