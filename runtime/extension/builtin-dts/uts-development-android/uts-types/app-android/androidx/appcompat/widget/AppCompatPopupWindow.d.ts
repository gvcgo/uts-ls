import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import View from '../../../android/view/View';
import PopupWindow from '../../../android/widget/PopupWindow';
import Class from '../../../java/lang/Class';
export default class AppCompatPopupWindow extends PopupWindow {
    public static class: Class<AppCompatPopupWindow>;
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public showAsDropDown(param0: View, param1: number, param2: number): void;
    public update(param0: number, param1: number): void;
    public update(param0: View, param1: number, param2: number, param3: number, param4: number): void;
    public update(param0: View, param1: number, param2: number): void;
    public showAsDropDown(param0: View, param1: number, param2: number, param3: number): void;
    public showAsDropDown(param0: View): void;
    public update(): void;
    public update(param0: number, param1: number, param2: number, param3: number): void;
    public update(param0: number, param1: number, param2: number, param3: number, param4: boolean): void;
}
