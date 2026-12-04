import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class CarrierId implements BaseColumns {
    public static class: Class<CarrierId>;
    public static SPECIFIC_CARRIER_ID: string;
    public static SPECIFIC_CARRIER_ID_NAME: string;
    public static CONTENT_URI: Uri;
    public static CARRIER_ID: string;
    public static CARRIER_NAME: string;
    public static getSpecificCarrierIdUriForSubscriptionId(param0: number): Uri;
    public static getUriForSubscriptionId(param0: number): Uri;
}
