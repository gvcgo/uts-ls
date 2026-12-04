import Context from '../../../../../../../android/content/Context';
import LinearLayout from '../../../../../../../android/widget/LinearLayout';
import AttributeSet from '../../../../../../../android/util/AttributeSet';
import CircleProgressBar from '../../../../../../../com/taobao/weex/ui/view/refresh/circlebar/CircleProgressBar';
import FrameLayout from '../../../../../../../android/widget/FrameLayout';
import View from '../../../../../../../android/view/View';
import Class from '../../../../../../../java/lang/Class';
export default class WXRefreshView extends FrameLayout {
    public static class: Class<WXRefreshView>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public setRefreshView(param0: View): void;
    public setProgressBgColor(param0: number): void;
    protected startAnimation(): void;
    public setProgressRotation(param0: number): void;
    public setProgressColor(param0: number): void;
    public setStartEndTrim(param0: number, param1: number): void;
    public setContentGravity(param0: number): void;
    protected stopAnimation(): void;
}
