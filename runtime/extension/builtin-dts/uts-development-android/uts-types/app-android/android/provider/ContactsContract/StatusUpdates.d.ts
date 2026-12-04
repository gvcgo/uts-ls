import PresenceColumns from '../../../android/provider/ContactsContract/PresenceColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import StatusColumns from '../../../android/provider/ContactsContract/StatusColumns';
import 1 from '../../../android/provider/ContactsContract/1';
export default class StatusUpdates implements StatusColumns, PresenceColumns {
    public static class: Class<StatusUpdates>;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static PROFILE_CONTENT_URI: Uri;
    public constructor(param0: any);
    public static getPresencePrecedence(param0: number): number;
    public static getPresenceIconResourceId(param0: number): number;
}
