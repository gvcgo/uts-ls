import Parcelable from '../../../../android/os/Parcelable';
import Builder from '../../../../android/net/wifi/rtt/RangingRequest/Builder';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class RangingRequest implements Parcelable {
    public static class: Class<RangingRequest>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getRttBurstSize(): number;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
    public static getMinRttBurstSize(): number;
    public static getMaxRttBurstSize(): number;
    public static getDefaultRttBurstSize(): number;
    public static getMaxPeers(): number;
}
