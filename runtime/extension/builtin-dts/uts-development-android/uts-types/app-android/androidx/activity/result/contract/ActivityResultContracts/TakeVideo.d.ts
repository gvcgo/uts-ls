import Context from '../../../../../android/content/Context';
import Bitmap from '../../../../../android/graphics/Bitmap';
import Uri from '../../../../../android/net/Uri';
import Object from '../../../../../java/lang/Object';
import Intent from '../../../../../android/content/Intent';
import Class from '../../../../../java/lang/Class';
import SynchronousResult from '../../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class TakeVideo extends ActivityResultContract {
    public static class: Class<TakeVideo>;
    public constructor();
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public getSynchronousResult(param0: Context, param1: Uri): SynchronousResult<any>;
    public parseResult(param0: number, param1: Intent): Bitmap;
    public createIntent(param0: Context, param1: Uri): Intent;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
}
