import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import NetworkCapabilities from '../../../android/net/NetworkCapabilities';
import Network from '../../../android/net/Network';
import LinkProperties from '../../../android/net/LinkProperties';
import Parcel from '../../../android/os/Parcel';
import PersistableBundle from '../../../android/os/PersistableBundle';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class DataStallReport implements Parcelable {
    public static class: Class<DataStallReport>;
    public static CREATOR: Creator<any>;
    public static KEY_TCP_PACKET_FAIL_RATE: string;
    public static DETECTION_METHOD_DNS_EVENTS: number;
    public static KEY_TCP_METRICS_COLLECTION_PERIOD_MILLIS: string;
    public static DETECTION_METHOD_TCP_METRICS: number;
    public static KEY_DNS_CONSECUTIVE_TIMEOUTS: string;
    public constructor(param0: Network, param1: number, param2: number, param3: LinkProperties, param4: NetworkCapabilities, param5: PersistableBundle);
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public getDetectionMethod(): number;
    public getReportTimestamp(): number;
    public getNetwork(): Network;
    public getNetworkCapabilities(): NetworkCapabilities;
    public getLinkProperties(): LinkProperties;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getStallDetails(): PersistableBundle;
    public hashCode(): number;
}
