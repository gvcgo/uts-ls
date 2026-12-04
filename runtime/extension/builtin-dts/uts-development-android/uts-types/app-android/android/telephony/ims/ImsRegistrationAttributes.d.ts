import Parcelable from '../../../android/os/Parcelable';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ImsRegistrationAttributes implements Parcelable {
    public static class: Class<ImsRegistrationAttributes>;
    public static CREATOR: Creator<any>;
    public static ATTR_EPDG_OVER_CELL_INTERNET: number;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getTransportType(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFeatureTags(): Set<any>;
    public describeContents(): number;
    public getAttributeFlags(): number;
    public hashCode(): number;
}
