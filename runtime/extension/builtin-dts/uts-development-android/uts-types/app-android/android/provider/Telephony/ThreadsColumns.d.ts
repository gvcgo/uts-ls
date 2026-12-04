import BaseColumns from '../../../android/provider/BaseColumns';
import Class from '../../../java/lang/Class';
export default interface ThreadsColumns extends BaseColumns {
    static HAS_ATTACHMENT: string;
    static READ: string;
    static ERROR: string;
    static TYPE: string;
    static MESSAGE_COUNT: string;
    static DATE: string;
    static SNIPPET: string;
    static ARCHIVED: string;
    static RECIPIENT_IDS: string;
    static SNIPPET_CHARSET: string;
}
