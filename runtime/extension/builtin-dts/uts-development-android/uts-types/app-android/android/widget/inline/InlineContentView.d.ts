import Rect from '../../../android/graphics/Rect';
import SurfaceControl from '../../../android/view/SurfaceControl';
import SurfaceControlCallback from '../../../android/widget/inline/InlineContentView/SurfaceControlCallback';
import Class from '../../../java/lang/Class';
import ViewGroup from '../../../android/view/ViewGroup';
export default class InlineContentView extends ViewGroup {
    public static class: Class<InlineContentView>;
    static SurfaceControlCallback: typeof SurfaceControlCallback;
    public constructor();
    public onLayout(param0: boolean, param1: number, param2: number, param3: number, param4: number): void;
    public setSurfaceControlCallback(param0: SurfaceControlCallback): void;
    public setZOrderedOnTop(param0: boolean): boolean;
    public getSurfaceControl(): SurfaceControl;
    protected onDetachedFromWindow(): void;
    public setClipBounds(param0: Rect): void;
    protected onAttachedToWindow(): void;
    public isZOrderedOnTop(): boolean;
}
