import Context from '../../../../../android/content/Context';
import Uri from '../../../../../android/net/Uri';
import Intent from '../../../../../android/content/Intent';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import SynchronousResult from '../../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class CreateDocument extends ActivityResultContract {
    public static class: Class<CreateDocument>;
    public constructor();
    public parseResult(param0: number, param1: Intent): Uri;
    public getSynchronousResult(param0: Context, param1: string): SynchronousResult<any>;
    public createIntent(param0: Context, param1: string): Intent;
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
}
