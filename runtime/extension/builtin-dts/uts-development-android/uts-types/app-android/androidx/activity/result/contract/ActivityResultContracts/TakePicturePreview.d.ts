import Context from '../../../../../android/content/Context';
import Void from '../../../../../java/lang/Void';
import Bitmap from '../../../../../android/graphics/Bitmap';
import Object from '../../../../../java/lang/Object';
import Intent from '../../../../../android/content/Intent';
import Class from '../../../../../java/lang/Class';
import SynchronousResult from '../../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class TakePicturePreview extends ActivityResultContract {
    public static class: Class<TakePicturePreview>;
    public constructor();
    public getSynchronousResult(param0: Context, param1: Void): SynchronousResult<any>;
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public parseResult(param0: number, param1: Intent): Bitmap;
    public createIntent(param0: Context, param1: Void): Intent;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
}
