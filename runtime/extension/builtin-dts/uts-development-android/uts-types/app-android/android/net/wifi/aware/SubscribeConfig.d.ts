import Parcelable from '../../../../android/os/Parcelable';
import Builder from '../../../../android/net/wifi/aware/SubscribeConfig/Builder';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class SubscribeConfig implements Parcelable {
    public static class: Class<SubscribeConfig>;
    public static CREATOR: Creator<any>;
    public static SUBSCRIBE_TYPE_PASSIVE: number;
    public static SUBSCRIBE_TYPE_ACTIVE: number;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
