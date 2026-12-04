import BarringServiceInfo from '../../android/telephony/BarringInfo/BarringServiceInfo';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class BarringInfo implements Parcelable {
    public static class: Class<BarringInfo>;
    public static BARRING_SERVICE_TYPE_SMS: number;
    public static BARRING_SERVICE_TYPE_MMTEL_VIDEO: number;
    public static CREATOR: Creator<any>;
    public static BARRING_SERVICE_TYPE_PS_SERVICE: number;
    public static BARRING_SERVICE_TYPE_EMERGENCY: number;
    public static BARRING_SERVICE_TYPE_MO_SIGNALLING: number;
    public static BARRING_SERVICE_TYPE_CS_VOICE: number;
    public static BARRING_SERVICE_TYPE_MO_DATA: number;
    public static BARRING_SERVICE_TYPE_CS_FALLBACK: number;
    public static BARRING_SERVICE_TYPE_CS_SERVICE: number;
    public static BARRING_SERVICE_TYPE_MMTEL_VOICE: number;
    static BarringServiceInfo: typeof BarringServiceInfo;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public getBarringServiceInfo(param0: number): BarringServiceInfo;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
