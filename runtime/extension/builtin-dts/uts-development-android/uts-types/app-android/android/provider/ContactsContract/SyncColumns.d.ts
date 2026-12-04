import BaseSyncColumns from '../../../android/provider/ContactsContract/BaseSyncColumns';
import Class from '../../../java/lang/Class';
export default interface SyncColumns extends BaseSyncColumns {
    static VERSION: string;
    static DIRTY: string;
    static SOURCE_ID: string;
    static ACCOUNT_TYPE: string;
    static ACCOUNT_NAME: string;
}
