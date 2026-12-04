import ContentResolver from '../../../android/content/ContentResolver';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class SimRecords {
    public static class: Class<SimRecords>;
    public static ELEMENTARY_FILE_TYPE: string;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_TYPE: string;
    public static ERROR_NAME_UNSUPPORTED: number;
    public static PHONE_NUMBER: string;
    public static NAME: string;
    public static SUBSCRIPTION_ID: string;
    public static RECORD_NUMBER: string;
    public static getEncodedNameLength(param0: ContentResolver, param1: string): number;
    public static getContentUri(param0: number, param1: number): Uri;
    public static getItemUri(param0: number, param1: number, param2: number): Uri;
}
