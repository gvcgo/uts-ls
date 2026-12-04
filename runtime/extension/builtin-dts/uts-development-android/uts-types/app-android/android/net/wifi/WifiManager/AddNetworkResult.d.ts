import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class AddNetworkResult implements Parcelable {
    public static class: Class<AddNetworkResult>;
    public statusCode: number;
    public networkId: number;
    public static CREATOR: Creator<any>;
    public static STATUS_ADD_WIFI_CONFIG_FAILURE: number;
    public static STATUS_ADD_PASSPOINT_FAILURE: number;
    public static STATUS_NO_PERMISSION_MODIFY_MAC_RANDOMIZATION: number;
    public static STATUS_NO_PERMISSION_MODIFY_PROXY_SETTING: number;
    public static STATUS_SUCCESS: number;
    public static STATUS_FAILURE_UPDATE_NETWORK_KEYS: number;
    public static STATUS_INVALID_CONFIGURATION: number;
    public static STATUS_NO_PERMISSION_MODIFY_CONFIG: number;
    public static STATUS_INVALID_CONFIGURATION_ENTERPRISE: number;
    public static STATUS_NO_PERMISSION: number;
    public static STATUS_FAILURE_UNKNOWN: number;
    public constructor(param0: number, param1: number);
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
