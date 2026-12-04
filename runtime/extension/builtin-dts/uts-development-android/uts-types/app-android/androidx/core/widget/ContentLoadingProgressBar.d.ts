import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import ProgressBar from '../../../android/widget/ProgressBar';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class ContentLoadingProgressBar extends ProgressBar {
    public static class: Class<ContentLoadingProgressBar>;
    public mDismissed: boolean;
    public mPostedHide: boolean;
    public mStartTime: number;
    public mPostedShow: boolean;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public onDetachedFromWindow(): void;
    public hide(): void;
    public onAttachedToWindow(): void;
    public show(): void;
}
