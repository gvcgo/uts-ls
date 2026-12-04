import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Builder from '../../../android/telephony/data/TrafficDescriptor/Builder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class TrafficDescriptor implements Parcelable {
    public static class: Class<TrafficDescriptor>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getOsAppId(): number[];
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDataNetworkName(): string;
    public describeContents(): number;
    public hashCode(): number;
}
