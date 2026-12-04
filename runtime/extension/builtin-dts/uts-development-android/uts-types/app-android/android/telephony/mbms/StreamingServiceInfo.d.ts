import Parcelable from '../../../android/os/Parcelable';
import ServiceInfo from '../../../android/telephony/mbms/ServiceInfo';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class StreamingServiceInfo extends ServiceInfo implements Parcelable {
    public static class: Class<StreamingServiceInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
