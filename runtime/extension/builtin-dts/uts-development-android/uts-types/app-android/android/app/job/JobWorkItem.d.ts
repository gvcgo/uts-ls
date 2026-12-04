import Parcelable from '../../../android/os/Parcelable';
import Intent from '../../../android/content/Intent';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class JobWorkItem implements Parcelable {
    public static class: Class<JobWorkItem>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Intent);
    public constructor(param0: Intent, param1: number, param2: number);
    public toString(): string;
    public getEstimatedNetworkUploadBytes(): number;
    public getEstimatedNetworkDownloadBytes(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getIntent(): Intent;
    public getDeliveryCount(): number;
    public describeContents(): number;
}
