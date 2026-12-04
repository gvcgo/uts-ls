import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class RouteSelectionDescriptor implements Parcelable {
    public static class: Class<RouteSelectionDescriptor>;
    public static CREATOR: Creator<any>;
    public static SESSION_TYPE_IPV4V6: number;
    public static ROUTE_SSC_MODE_3: number;
    public static ROUTE_SSC_MODE_2: number;
    public static ROUTE_SSC_MODE_1: number;
    public static SESSION_TYPE_IPV4: number;
    public static SESSION_TYPE_IPV6: number;
    public constructor();
    public getSliceInfo(): List<any>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public getDataNetworkName(): List<any>;
    public getSessionType(): number;
    public getSscMode(): number;
    public getPrecedence(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
