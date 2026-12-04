import Class from '../../../../java/lang/Class';
import Insets from '../../../../androidx/core/graphics/Insets';
import Bounds from '../../../../android/view/WindowInsetsAnimation/Bounds';
export default class BoundsCompat {
    public static class: Class<BoundsCompat>;
    public constructor(param0: Insets, param1: Insets);
    public toString(): string;
    public getLowerBound(): Insets;
    public toBounds(): Bounds;
    public getUpperBound(): Insets;
    public inset(param0: Insets): BoundsCompat;
    public static toBoundsCompat(param0: Bounds): BoundsCompat;
}
