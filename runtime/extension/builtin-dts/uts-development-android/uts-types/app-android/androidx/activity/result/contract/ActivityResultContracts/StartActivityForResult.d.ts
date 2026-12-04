import Context from '../../../../../android/content/Context';
import Intent from '../../../../../android/content/Intent';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
import ActivityResult from '../../../../../androidx/activity/result/ActivityResult';
export default class StartActivityForResult extends ActivityResultContract {
    public static class: Class<StartActivityForResult>;
    public static EXTRA_ACTIVITY_OPTIONS_BUNDLE: string;
    public constructor();
    public createIntent(param0: Context, param1: Intent): Intent;
    public parseResult(param0: number, param1: Intent): Object;
    public parseResult(param0: number, param1: Intent): ActivityResult;
    public createIntent(param0: Context, param1: Object): Intent;
}
