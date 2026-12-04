import ApnSetting from '../../android/telephony/data/ApnSetting';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import LinkProperties from '../../android/net/LinkProperties';
import Parcel from '../../android/os/Parcel';
export default class PreciseDataConnectionState implements Parcelable {
    public static class: Class<PreciseDataConnectionState>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getNetworkType(): number;
    public toString(): string;
    public getApnSetting(): ApnSetting;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public getState(): number;
    public getTransportType(): number;
    public getId(): number;
    public getLinkProperties(): LinkProperties;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLastCauseCode(): number;
    public hashCode(): number;
}
