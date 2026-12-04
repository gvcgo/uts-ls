import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class ServiceStateTable {
    public static class: Class<ServiceStateTable>;
    public static AUTHORITY: string;
    public static IS_MANUAL_NETWORK_SELECTION: string;
    public static VOICE_REG_STATE: string;
    public static DATA_NETWORK_TYPE: string;
    public static CONTENT_URI: Uri;
    public static DUPLEX_MODE: string;
    public static DATA_REG_STATE: string;
    public static VOICE_OPERATOR_NUMERIC: string;
    public static getUriForSubscriptionId(param0: number): Uri;
    public static getUriForSubscriptionIdAndField(param0: number, param1: string): Uri;
}
