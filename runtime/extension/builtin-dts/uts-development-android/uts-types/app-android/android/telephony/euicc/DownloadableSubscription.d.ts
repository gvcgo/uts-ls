import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class DownloadableSubscription implements Parcelable {
    public static class: Class<DownloadableSubscription>;
    public static CREATOR: Creator<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getEncodedActivationCode(): string;
    public getConfirmationCode(): string;
    public describeContents(): number;
    public static forActivationCode(param0: string): DownloadableSubscription;
}
