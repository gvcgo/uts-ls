import Builder from '../../../../android/net/wifi/aware/PublishConfig/Builder';
import Parcelable from '../../../../android/os/Parcelable';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class PublishConfig implements Parcelable {
    public static class: Class<PublishConfig>;
    public static CREATOR: Creator<any>;
    public static PUBLISH_TYPE_UNSOLICITED: number;
    public static PUBLISH_TYPE_SOLICITED: number;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
