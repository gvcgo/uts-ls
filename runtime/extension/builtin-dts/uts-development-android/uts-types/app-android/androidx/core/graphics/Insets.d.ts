import Rect from '../../../android/graphics/Rect';
import Insets from '../../../android/graphics/Insets';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Insets {
    public static class: Class<Insets>;
    public top: number;
    public bottom: number;
    public left: number;
    public right: number;
    public static NONE: Insets;
    public toString(): string;
    public equals(param0: Object): boolean;
    public toPlatformInsets(): Insets;
    public hashCode(): number;
    public static min(param0: Insets, param1: Insets): Insets;
    public static max(param0: Insets, param1: Insets): Insets;
    public static add(param0: Insets, param1: Insets): Insets;
    public static of(param0: Rect): Insets;
    public static toCompatInsets(param0: Insets): Insets;
    public static subtract(param0: Insets, param1: Insets): Insets;
    public static of(param0: number, param1: number, param2: number, param3: number): Insets;
    public static wrap(param0: Insets): Insets;
}
