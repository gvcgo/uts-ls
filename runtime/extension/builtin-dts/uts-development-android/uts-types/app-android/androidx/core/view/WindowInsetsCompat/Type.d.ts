import InsetsType from '../../../../androidx/core/view/WindowInsetsCompat/Type/InsetsType';
import Class from '../../../../java/lang/Class';
export default class Type {
    public static class: Class<Type>;
    public static SYSTEM_GESTURES: number;
    public static CAPTION_BAR: number;
    public static DISPLAY_CUTOUT: number;
    public static STATUS_BARS: number;
    public static WINDOW_DECOR: number;
    public static MANDATORY_SYSTEM_GESTURES: number;
    public static SIZE: number;
    public static TAPPABLE_ELEMENT: number;
    public static IME: number;
    public static NAVIGATION_BARS: number;
    public static LAST: number;
    public static FIRST: number;
    static InsetsType: typeof InsetsType;
    public static ime(): number;
    public static statusBars(): number;
    public static tappableElement(): number;
    public static mandatorySystemGestures(): number;
    public static indexOf(param0: number): number;
    public static captionBar(): number;
    public static all(): number;
    public static systemGestures(): number;
    public static displayCutout(): number;
    public static systemBars(): number;
    public static navigationBars(): number;
}
