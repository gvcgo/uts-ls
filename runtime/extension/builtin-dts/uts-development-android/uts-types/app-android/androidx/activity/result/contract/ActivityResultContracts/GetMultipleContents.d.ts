import Context from '../../../../../android/content/Context';
import List from '../../../../../java/util/List';
import Intent from '../../../../../android/content/Intent';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import SynchronousResult from '../../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class GetMultipleContents extends ActivityResultContract {
    public static class: Class<GetMultipleContents>;
    public constructor();
    public getSynchronousResult(param0: Context, param1: string): SynchronousResult<any>;
    public createIntent(param0: Context, param1: string): Intent;
    public parseResult(param0: number, param1: Intent): List<any>;
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public parseResult(param0: number, param1: Intent): Object;
    public createIntent(param0: Context, param1: Object): Intent;
    public static getClipDataUris(param0: Intent): List<any>;
}
