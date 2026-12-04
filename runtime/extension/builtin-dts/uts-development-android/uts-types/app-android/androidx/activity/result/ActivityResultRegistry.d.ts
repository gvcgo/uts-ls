import Bundle from '../../../android/os/Bundle';
import ActivityResultLauncher from '../../../androidx/activity/result/ActivityResultLauncher';
import Intent from '../../../android/content/Intent';
import Random from '../../../java/util/Random';
import ActivityResultCallback from '../../../androidx/activity/result/ActivityResultCallback';
import ArrayList from '../../../java/util/ArrayList';
import ActivityOptionsCompat from '../../../androidx/core/app/ActivityOptionsCompat';
import Map from '../../../java/util/Map';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CallbackAndContract from '../../../androidx/activity/result/ActivityResultRegistry/CallbackAndContract';
import ActivityResultContract from '../../../androidx/activity/result/contract/ActivityResultContract';
export default class ActivityResultRegistry {
    public static class: Class<ActivityResultRegistry>;
    public mParsedPendingResults: Map<any, any>;
    public mLaunchedKeys: ArrayList<any>;
    public mKeyToCallback: Map<any, any>;
    public mPendingResults: Bundle;
    public constructor();
    public unregister(param0: string): void;
    public onSaveInstanceState(param0: Bundle): void;
    public onLaunch<I, O>(param0: number, param1: ActivityResultContract<any, any>, param2: Object, param3: ActivityOptionsCompat): void;
    public onRestoreInstanceState(param0: Bundle): void;
    public register<I, O>(param0: string, param1: ActivityResultContract<any, any>, param2: ActivityResultCallback<any>): ActivityResultLauncher<any>;
    public dispatchResult(param0: number, param1: number, param2: Intent): boolean;
    public dispatchResult<O>(param0: number, param1: Object): boolean;
    public register<I, O>(param0: string, param1: androidx.lifecycle.LifecycleOwner, param2: ActivityResultContract<any, any>, param3: ActivityResultCallback<any>): ActivityResultLauncher<any>;
}
