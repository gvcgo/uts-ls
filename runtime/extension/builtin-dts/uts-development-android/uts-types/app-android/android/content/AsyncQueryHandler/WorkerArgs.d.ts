import Handler from '../../../android/os/Handler';
import Uri from '../../../android/net/Uri';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ContentValues from '../../../android/content/ContentValues';
export default class WorkerArgs {
    public static class: Class<WorkerArgs>;
    public result: Object;
    public selection: string;
    public cookie: Object;
    public orderBy: string;
    public projection: string[];
    public handler: Handler;
    public uri: Uri;
    public selectionArgs: string[];
    public values: ContentValues;
    protected constructor();
}
