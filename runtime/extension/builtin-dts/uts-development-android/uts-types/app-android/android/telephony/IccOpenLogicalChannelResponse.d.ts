import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class IccOpenLogicalChannelResponse implements Parcelable {
    public static class: Class<IccOpenLogicalChannelResponse>;
    public static CREATOR: Creator<any>;
    public static STATUS_NO_ERROR: number;
    public static STATUS_MISSING_RESOURCE: number;
    public static STATUS_NO_SUCH_ELEMENT: number;
    public static STATUS_UNKNOWN_ERROR: number;
    public static INVALID_CHANNEL: number;
    public constructor();
    public toString(): string;
    public getSelectResponse(): number[];
    public describeContents(): number;
    public getChannel(): number;
    public getStatus(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
