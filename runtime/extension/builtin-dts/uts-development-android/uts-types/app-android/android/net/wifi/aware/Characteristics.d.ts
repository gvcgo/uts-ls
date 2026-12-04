import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class Characteristics implements Parcelable {
    public static class: Class<Characteristics>;
    public static CREATOR: Creator<any>;
    public static WIFI_AWARE_CIPHER_SUITE_NCS_SK_128: number;
    public static WIFI_AWARE_CIPHER_SUITE_NCS_SK_256: number;
    public constructor();
    public getSupportedCipherSuites(): number;
    public getMaxServiceSpecificInfoLength(): number;
    public getMaxMatchFilterLength(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getMaxServiceNameLength(): number;
    public isInstantCommunicationModeSupported(): boolean;
    public describeContents(): number;
}
