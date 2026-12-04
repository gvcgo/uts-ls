import Context from '../../../../../android/content/Context';
import Map from '../../../../../java/util/Map';
import Intent from '../../../../../android/content/Intent';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import SynchronousResult from '../../../../../androidx/activity/result/contract/ActivityResultContract/SynchronousResult';
import ActivityResultContract from '../../../../../androidx/activity/result/contract/ActivityResultContract';
export default class RequestMultiplePermissions extends ActivityResultContract {
    public static class: Class<RequestMultiplePermissions>;
    public static EXTRA_PERMISSION_GRANT_RESULTS: string;
    public static ACTION_REQUEST_PERMISSIONS: string;
    public static EXTRA_PERMISSIONS: string;
    public constructor();
    public parseResult(param0: number, param1: Intent): Map<any, any>;
    public getSynchronousResult(param0: Context, param1: Object): SynchronousResult<any>;
    public createIntent(param0: Context, param1: string[]): Intent;
    public parseResult(param0: number, param1: Intent): Object;
    public getSynchronousResult(param0: Context, param1: string[]): SynchronousResult<any>;
    public createIntent(param0: Context, param1: Object): Intent;
    public static createIntent(param0: string[]): Intent;
}
