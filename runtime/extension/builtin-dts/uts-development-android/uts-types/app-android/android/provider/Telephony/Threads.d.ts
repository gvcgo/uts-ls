import ThreadsColumns from '../../../android/provider/Telephony/ThreadsColumns';
import Context from '../../../android/content/Context';
import Uri from '../../../android/net/Uri';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class Threads implements ThreadsColumns {
    public static class: Class<Threads>;
    public static COMMON_THREAD: number;
    public static CONTENT_URI: Uri;
    public static BROADCAST_THREAD: number;
    public static OBSOLETE_THREADS_URI: Uri;
    public static getOrCreateThreadId(param0: Context, param1: string): number;
    public static getOrCreateThreadId(param0: Context, param1: Set<any>): number;
}
