import Context from '../../../../../android/content/Context';
import Boolean from '../../../../../java/lang/Boolean';
import Intent from '../../../../../android/content/Intent';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import SynchronousResult from '../../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class RequestPermission extends ActivityResultContract {
    public static class: Class<RequestPermission>;
    public constructor();
    public getSynchronousResult(param0: Context, param1: string): SynchronousResult<any>;
    public createIntent(param0: Context, param1: string): Intent;
    public parseResult(param0: number, param1: Intent): Boolean;
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
}
