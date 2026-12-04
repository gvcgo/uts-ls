import ActivityResultRegistry from '../../../androidx/activity/result/ActivityResultRegistry';
import ActivityResultLauncher from '../../../androidx/activity/result/ActivityResultLauncher';
import Class from '../../../java/lang/Class';
import ActivityResultCallback from '../../../androidx/activity/result/ActivityResultCallback';
import ActivityResultContract from '../../../androidx/activity/result/contract/ActivityResultContract';
export default interface ActivityResultCaller {
    registerForActivityResult<I, O>(param0: ActivityResultContract<any, any>, param1: ActivityResultCallback<any>): ActivityResultLauncher<any>;
    registerForActivityResult<I, O>(param0: ActivityResultContract<any, any>, param1: ActivityResultRegistry, param2: ActivityResultCallback<any>): ActivityResultLauncher<any>;
}
