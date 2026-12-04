import MediaDescription from '../../../../android/media/MediaDescription';
import Parcelable from '../../../../android/os/Parcelable';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class QueueItem implements Parcelable {
    public static class: Class<QueueItem>;
    public static CREATOR: Creator<any>;
    public static UNKNOWN_ID: number;
    public constructor(param0: MediaDescription, param1: number);
    public toString(): string;
    public getQueueId(): number;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDescription(): MediaDescription;
    public describeContents(): number;
}
