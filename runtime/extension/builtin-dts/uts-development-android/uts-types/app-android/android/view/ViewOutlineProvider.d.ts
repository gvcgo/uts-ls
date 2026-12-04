import Outline from '../../android/graphics/Outline';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default class ViewOutlineProvider {
    public static class: Class<ViewOutlineProvider>;
    public static BOUNDS: ViewOutlineProvider;
    public static BACKGROUND: ViewOutlineProvider;
    public static PADDED_BOUNDS: ViewOutlineProvider;
    public constructor();
    public getOutline(param0: View, param1: Outline): void;
}
