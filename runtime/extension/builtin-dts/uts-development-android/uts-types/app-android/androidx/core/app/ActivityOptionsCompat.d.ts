import Rect from '../../../android/graphics/Rect';
import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import PendingIntent from '../../../android/app/PendingIntent';
import Bitmap from '../../../android/graphics/Bitmap';
import Pair from '../../../androidx/core/util/Pair';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default class ActivityOptionsCompat {
    public static class: Class<ActivityOptionsCompat>;
    public static EXTRA_USAGE_TIME_REPORT_PACKAGES: string;
    public static EXTRA_USAGE_TIME_REPORT: string;
    protected constructor();
    public setLaunchBounds(param0: Rect): ActivityOptionsCompat;
    public requestUsageTimeReport(param0: PendingIntent): void;
    public update(param0: ActivityOptionsCompat): void;
    public getLaunchBounds(): Rect;
    public toBundle(): Bundle;
    public static makeClipRevealAnimation(param0: View, param1: number, param2: number, param3: number, param4: number): ActivityOptionsCompat;
    public static makeSceneTransitionAnimation(param0: Activity, param1: View, param2: string): ActivityOptionsCompat;
    public static makeTaskLaunchBehind(): ActivityOptionsCompat;
    public static makeBasic(): ActivityOptionsCompat;
    public static makeCustomAnimation(param0: Context, param1: number, param2: number): ActivityOptionsCompat;
    public static makeThumbnailScaleUpAnimation(param0: View, param1: Bitmap, param2: number, param3: number): ActivityOptionsCompat;
    public static makeScaleUpAnimation(param0: View, param1: number, param2: number, param3: number, param4: number): ActivityOptionsCompat;
    public static makeSceneTransitionAnimation(param0: Activity, param1: Pair<any, any, any, any>[]): ActivityOptionsCompat;
}
