import Context from '../../../../../android/content/Context';
import Void from '../../../../../java/lang/Void';
import Uri from '../../../../../android/net/Uri';
import Intent from '../../../../../android/content/Intent';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class PickContact extends ActivityResultContract {
    public static class: Class<PickContact>;
    public constructor();
    public parseResult(param0: number, param1: Intent): Uri;
    public createIntent(param0: Context, param1: Void): Intent;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
}
