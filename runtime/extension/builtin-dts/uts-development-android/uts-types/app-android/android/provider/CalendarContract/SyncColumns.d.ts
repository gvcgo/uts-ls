import CalendarSyncColumns from '../../../android/provider/CalendarContract/CalendarSyncColumns';
import Class from '../../../java/lang/Class';
export default interface SyncColumns extends CalendarSyncColumns {
    static DIRTY: string;
    static _SYNC_ID: string;
    static DELETED: string;
    static ACCOUNT_TYPE: string;
    static CAN_PARTIALLY_UPDATE: string;
    static MUTATORS: string;
    static ACCOUNT_NAME: string;
}
