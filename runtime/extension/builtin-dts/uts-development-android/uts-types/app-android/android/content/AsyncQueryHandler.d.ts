import Uri from '../../android/net/Uri';
import Message from '../../android/os/Message';
import WorkerArgs from '../../android/content/AsyncQueryHandler/WorkerArgs';
import ContentResolver from '../../android/content/ContentResolver';
import Handler from '../../android/os/Handler';
import Looper from '../../android/os/Looper';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ContentValues from '../../android/content/ContentValues';
import Cursor from '../../android/database/Cursor';
export default class AsyncQueryHandler extends Handler {
    public static class: Class<AsyncQueryHandler>;
    static WorkerArgs: typeof WorkerArgs;
    public constructor(param0: ContentResolver);
    protected createHandler(param0: Looper): Handler;
    public startUpdate(param0: number, param1: Object, param2: Uri, param3: ContentValues, param4: string, param5: string[]): void;
    public startQuery(param0: number, param1: Object, param2: Uri, param3: string[], param4: string, param5: string[], param6: string): void;
    public handleMessage(param0: Message): void;
    public cancelOperation(param0: number): void;
    protected onDeleteComplete(param0: number, param1: Object, param2: number): void;
    protected onInsertComplete(param0: number, param1: Object, param2: Uri): void;
    protected onQueryComplete(param0: number, param1: Object, param2: Cursor): void;
    public startDelete(param0: number, param1: Object, param2: Uri, param3: string, param4: string[]): void;
    public startInsert(param0: number, param1: Object, param2: Uri, param3: ContentValues): void;
    protected onUpdateComplete(param0: number, param1: Object, param2: number): void;
}
