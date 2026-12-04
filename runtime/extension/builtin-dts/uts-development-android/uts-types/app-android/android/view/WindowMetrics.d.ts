import Rect from '../../android/graphics/Rect';
import WindowInsets from '../../android/view/WindowInsets';
import Class from '../../java/lang/Class';
export default class WindowMetrics {
    public static class: Class<WindowMetrics>;
    public constructor(param0: Rect, param1: WindowInsets);
    public getWindowInsets(): WindowInsets;
    public getBounds(): Rect;
}
