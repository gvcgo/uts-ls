import Rect from '../../android/graphics/Rect';
import ScrollCaptureCallback from '../../android/view/ScrollCaptureCallback';
import View from '../../android/view/View';
import Point from '../../android/graphics/Point';
import Class from '../../java/lang/Class';
export default class ScrollCaptureTarget {
    public static class: Class<ScrollCaptureTarget>;
    public constructor(param0: View, param1: Rect, param2: Point, param3: ScrollCaptureCallback);
    public toString(): string;
    public getHint(): number;
    public getContainingView(): View;
    public getPositionInWindow(): Point;
    public getLocalVisibleRect(): Rect;
    public updatePositionInWindow(): void;
    public getCallback(): ScrollCaptureCallback;
    public getScrollBounds(): Rect;
    public setScrollBounds(param0: Rect): void;
}
