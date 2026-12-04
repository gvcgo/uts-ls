import Context from '../../../../android/content/Context';
import Object from '../../../../java/lang/Object';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import SynchronousResult from '../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
export default class ActivityResultContract<I, O> {
    public static class: Class<ActivityResultContract<any, any>>;
    static SynchronousResult: typeof SynchronousResult;
    public constructor();
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
}
