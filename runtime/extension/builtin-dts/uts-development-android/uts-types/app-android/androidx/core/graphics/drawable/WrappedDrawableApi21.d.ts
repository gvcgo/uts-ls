import Rect from '../../../../android/graphics/Rect';
import DrawableWrapperState from '../../../../androidx/core/graphics/drawable/WrappedDrawableApi14/DrawableWrapperState';
import WrappedDrawableApi14 from '../../../../androidx/core/graphics/drawable/WrappedDrawableApi14';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import ColorStateList from '../../../../android/content/res/ColorStateList';
import Outline from '../../../../android/graphics/Outline';
import WrappedDrawableState from '../../../../androidx/core/graphics/drawable/WrappedDrawableState';
import { Mode } from '../../../../android/graphics/PorterDuff/Mode';
import Class from '../../../../java/lang/Class';
import Method from '../../../../java/lang/reflect/Method';
import Resources from '../../../../android/content/res/Resources';
export default class WrappedDrawableApi21 extends WrappedDrawableApi14 {
    public static class: Class<WrappedDrawableApi21>;
    public constructor(param0: Drawable);
    public constructor(param0: WrappedDrawableState, param1: Resources);
    public constructor(param0: DrawableWrapperState, param1: Resources);
    public setTintMode(param0: Mode): void;
    public setHotspotBounds(param0: number, param1: number, param2: number, param3: number): void;
    public isProjected(): boolean;
    public setHotspot(param0: number, param1: number): void;
    public setTint(param0: number): void;
    public mutateConstantState(): DrawableWrapperState;
    public getOutline(param0: Outline): void;
    public getDirtyBounds(): Rect;
    public setState(param0: number[]): boolean;
    protected isCompatTintEnabled(): boolean;
    public setTintList(param0: ColorStateList): void;
}
