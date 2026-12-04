import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class DeviceProductInfo implements Parcelable {
    public static class: Class<DeviceProductInfo>;
    public static CONNECTION_TO_SINK_DIRECT: number;
    public static CREATOR: Creator<any>;
    public static CONNECTION_TO_SINK_TRANSITIVE: number;
    public static CONNECTION_TO_SINK_BUILT_IN: number;
    public static CONNECTION_TO_SINK_UNKNOWN: number;
    public constructor(param0: string, param1: string, param2: string, param3: number, param4: number);
    public getManufactureYear(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getName(): string;
    public getConnectionToSinkType(): number;
    public getManufactureWeek(): number;
    public describeContents(): number;
    public getManufacturerPnpId(): string;
    public getProductId(): string;
    public getModelYear(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
