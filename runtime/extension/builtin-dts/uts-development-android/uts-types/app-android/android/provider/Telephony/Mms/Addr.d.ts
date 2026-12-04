import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Addr implements BaseColumns {
    public static class: Class<Addr>;
    public static TYPE: string;
    public static CONTACT_ID: string;
    public static CHARSET: string;
    public static ADDRESS: string;
    public static MSG_ID: string;
    public static getAddrUriForMessage(param0: string): Uri;
}
