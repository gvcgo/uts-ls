import PopupWindow from '../../../android/widget/PopupWindow';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Field from '../../../java/lang/reflect/Field';
import Method from '../../../java/lang/reflect/Method';
export default class PopupWindowCompat {
    public static class: Class<PopupWindowCompat>;
    public static setWindowLayoutType(param0: PopupWindow, param1: number): void;
    public static getWindowLayoutType(param0: PopupWindow): number;
    public static setOverlapAnchor(param0: PopupWindow, param1: boolean): void;
    public static showAsDropDown(param0: PopupWindow, param1: View, param2: number, param3: number, param4: number): void;
    public static getOverlapAnchor(param0: PopupWindow): boolean;
}
