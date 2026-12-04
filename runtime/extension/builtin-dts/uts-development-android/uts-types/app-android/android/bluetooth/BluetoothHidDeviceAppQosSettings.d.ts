import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class BluetoothHidDeviceAppQosSettings implements Parcelable {
    public static class: Class<BluetoothHidDeviceAppQosSettings>;
    public static CREATOR: Creator<any>;
    public static SERVICE_NO_TRAFFIC: number;
    public static SERVICE_GUARANTEED: number;
    public static SERVICE_BEST_EFFORT: number;
    public static MAX: number;
    public constructor(param0: number, param1: number, param2: number, param3: number, param4: number, param5: number);
    public getServiceType(): number;
    public getTokenRate(): number;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPeakBandwidth(): number;
    public getLatency(): number;
    public getDelayVariation(): number;
    public getTokenBucketSize(): number;
}
