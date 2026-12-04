import Rect from '../../android/graphics/Rect';
import Surface from '../../android/view/Surface';
import Point from '../../android/graphics/Point';
import Class from '../../java/lang/Class';
export default class ScrollCaptureSession {
    public static class: Class<ScrollCaptureSession>;
    public constructor(param0: Surface, param1: Rect, param2: Point);
    public getSurface(): Surface;
    public getPositionInWindow(): Point;
    public getScrollBounds(): Rect;
}
