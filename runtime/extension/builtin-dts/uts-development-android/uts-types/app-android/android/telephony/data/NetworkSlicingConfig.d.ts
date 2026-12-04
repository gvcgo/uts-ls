import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class NetworkSlicingConfig implements Parcelable {
    public static class: Class<NetworkSlicingConfig>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getUrspRules(): List<any>;
    public getSliceInfo(): List<any>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
