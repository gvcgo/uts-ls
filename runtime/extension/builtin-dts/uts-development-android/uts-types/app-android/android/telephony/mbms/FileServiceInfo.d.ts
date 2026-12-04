import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import ServiceInfo from '../../../android/telephony/mbms/ServiceInfo';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FileServiceInfo extends ServiceInfo implements Parcelable {
    public static class: Class<FileServiceInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFiles(): List<any>;
    public describeContents(): number;
}
