import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ExternalStorageStats implements Parcelable {
    public static class: Class<ExternalStorageStats>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getAudioBytes(): number;
    public getVideoBytes(): number;
    public getAppBytes(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTotalBytes(): number;
    public getImageBytes(): number;
    public describeContents(): number;
}
