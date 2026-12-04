import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import LinearLayoutCompat from '../../../androidx/appcompat/widget/LinearLayoutCompat';
export default class AlertDialogLayout extends LinearLayoutCompat {
    public static class: Class<AlertDialogLayout>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    protected onLayout(param0: boolean, param1: number, param2: number, param3: number, param4: number): void;
    protected onMeasure(param0: number, param1: number): void;
}
