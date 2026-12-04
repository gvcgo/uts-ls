import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Part implements BaseColumns {
    public static class: Class<Part>;
    public static SEQ: string;
    public static _DATA: string;
    public static CT_TYPE: string;
    public static TEXT: string;
    public static MSG_ID: string;
    public static NAME: string;
    public static CONTENT_ID: string;
    public static CONTENT_DISPOSITION: string;
    public static CT_START: string;
    public static CHARSET: string;
    public static FILENAME: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static CONTENT_LOCATION: string;
    public static getPartUriForMessage(param0: string): Uri;
}
