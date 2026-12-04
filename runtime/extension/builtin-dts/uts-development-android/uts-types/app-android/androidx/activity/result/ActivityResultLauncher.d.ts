import ActivityOptionsCompat from '../../../androidx/core/app/ActivityOptionsCompat';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ActivityResultContract from '../../../androidx/activity/result/contract/ActivityResultContract';
export default class ActivityResultLauncher<I> {
    public static class: Class<ActivityResultLauncher<any>>;
    public constructor();
    public launch(param0: Object): void;
    public unregister(): void;
    public launch(param0: Object, param1: ActivityOptionsCompat): void;
    public getContract(): ActivityResultContract<any, any>;
}
