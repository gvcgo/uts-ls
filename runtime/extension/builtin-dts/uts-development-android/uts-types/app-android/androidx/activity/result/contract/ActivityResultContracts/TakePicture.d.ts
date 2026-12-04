import Context from '../../../../../android/content/Context';
import Uri from '../../../../../android/net/Uri';
import Boolean from '../../../../../java/lang/Boolean';
import Intent from '../../../../../android/content/Intent';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import SynchronousResult from '../../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class TakePicture extends ActivityResultContract {
    public static class: Class<TakePicture>;
    public constructor();
    public parseResult(param0: number, param1: Intent): Boolean;
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public getSynchronousResult(param0: Context, param1: Uri): SynchronousResult<any>;
    public createIntent(param0: Context, param1: Uri): Intent;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
}
