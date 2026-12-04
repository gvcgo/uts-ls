import Context from '../../../android/content/Context';
import Rect from '../../../android/graphics/Rect';
import TextView from '../../../android/widget/TextView';
import CharSequence from '../../../java/lang/CharSequence';
import LayoutParams from '../../../android/view/WindowManager/LayoutParams';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class TooltipPopup {
    public static class: Class<TooltipPopup>;
    public constructor(param0: Context);
    public isShowing(): boolean;
    public show(param0: View, param1: number, param2: number, param3: boolean, param4: CharSequence): void;
    public hide(): void;
}
