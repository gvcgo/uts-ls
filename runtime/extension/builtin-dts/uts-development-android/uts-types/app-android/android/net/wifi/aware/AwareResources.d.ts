import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class AwareResources implements Parcelable {
    public static class: Class<AwareResources>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number, param2: number);
    public getAvailableSubscribeSessionsCount(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAvailableDataPathsCount(): number;
    public getAvailablePublishSessionsCount(): number;
    public describeContents(): number;
}
