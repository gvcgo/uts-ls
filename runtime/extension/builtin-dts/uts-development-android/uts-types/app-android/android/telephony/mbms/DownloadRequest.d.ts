import Parcelable from '../../../android/os/Parcelable';
import Uri from '../../../android/net/Uri';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Builder from '../../../android/telephony/mbms/DownloadRequest/Builder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class DownloadRequest implements Parcelable {
    public static class: Class<DownloadRequest>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getSubscriptionId(): number;
    public equals(param0: Object): boolean;
    public toByteArray(): number[];
    public getDestinationUri(): Uri;
    public describeContents(): number;
    public getSourceUri(): Uri;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFileServiceId(): string;
    public hashCode(): number;
    public static getMaxAppIntentSize(): number;
    public static getMaxDestinationUriSize(): number;
}
