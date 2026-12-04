import Context from '../../../android/content/Context';
import Rect from '../../../android/graphics/Rect';
import LinearLayout from '../../../android/widget/LinearLayout';
import AttributeSet from '../../../android/util/AttributeSet';
import FitWindowsViewGroup from '../../../androidx/appcompat/widget/FitWindowsViewGroup';
import Class from '../../../java/lang/Class';
import OnFitSystemWindowsListener from '../../../androidx/appcompat/widget/FitWindowsViewGroup/OnFitSystemWindowsListener';
export default class FitWindowsLinearLayout extends LinearLayout implements FitWindowsViewGroup {
    public static class: Class<FitWindowsLinearLayout>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    public setOnFitSystemWindowsListener(param0: OnFitSystemWindowsListener): void;
    protected fitSystemWindows(param0: Rect): boolean;
}
