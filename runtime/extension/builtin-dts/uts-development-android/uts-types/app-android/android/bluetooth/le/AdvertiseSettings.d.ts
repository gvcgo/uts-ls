import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Builder from '../../../android/bluetooth/le/AdvertiseSettings/Builder';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class AdvertiseSettings implements Parcelable {
    public static class: Class<AdvertiseSettings>;
    public static ADVERTISE_MODE_BALANCED: number;
    public static CREATOR: Creator<any>;
    public static ADVERTISE_MODE_LOW_POWER: number;
    public static ADVERTISE_TX_POWER_ULTRA_LOW: number;
    public static ADVERTISE_TX_POWER_HIGH: number;
    public static ADVERTISE_MODE_LOW_LATENCY: number;
    public static ADVERTISE_TX_POWER_LOW: number;
    public static ADVERTISE_TX_POWER_MEDIUM: number;
    static Builder: typeof Builder;
    public toString(): string;
    public getMode(): number;
    public getTimeout(): number;
    public getTxPowerLevel(): number;
    public describeContents(): number;
    public isConnectable(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
}
