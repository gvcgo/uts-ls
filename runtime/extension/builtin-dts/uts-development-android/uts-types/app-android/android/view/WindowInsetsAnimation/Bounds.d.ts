import Insets from '../../../android/graphics/Insets';
import Class from '../../../java/lang/Class';
export default class Bounds {
    public static class: Class<Bounds>;
    public constructor(param0: Insets, param1: Insets);
    public toString(): string;
    public getUpperBound(): Insets;
    public inset(param0: Insets): Bounds;
    public getLowerBound(): Insets;
}
