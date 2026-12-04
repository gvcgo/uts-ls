import Builder from '../../../android/net/vcn/VcnConfig/Builder';
import Parcelable from '../../../android/os/Parcelable';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class VcnConfig implements Parcelable {
    public static class: Class<VcnConfig>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getGatewayConnectionConfigs(): Set<any>;
    public describeContents(): number;
    public hashCode(): number;
}
