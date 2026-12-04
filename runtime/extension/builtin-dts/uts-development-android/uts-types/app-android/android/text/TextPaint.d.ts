import Paint from '../../android/graphics/Paint';
import Class from '../../java/lang/Class';
export default class TextPaint extends Paint {
    public static class: Class<TextPaint>;
    public baselineShift: number;
    public linkColor: number;
    public bgColor: number;
    public underlineThickness: number;
    public density: number;
    public drawableState: number[];
    public underlineColor: number;
    public constructor(param0: number);
    public constructor();
    public constructor(param0: Paint);
    public set(param0: TextPaint): void;
    public getUnderlineThickness(): number;
}
