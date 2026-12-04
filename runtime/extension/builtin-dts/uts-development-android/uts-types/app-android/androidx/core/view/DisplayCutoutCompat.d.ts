import Rect from '../../../android/graphics/Rect';
import List from '../../../java/util/List';
import DisplayCutout from '../../../android/view/DisplayCutout';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Insets from '../../../androidx/core/graphics/Insets';
export default class DisplayCutoutCompat {
    public static class: Class<DisplayCutoutCompat>;
    public constructor(param0: Rect, param1: List<any>);
    public constructor(param0: Insets, param1: Rect, param2: Rect, param3: Rect, param4: Rect, param5: Insets);
    public toString(): string;
    public getSafeInsetBottom(): number;
    public equals(param0: Object): boolean;
    public getSafeInsetLeft(): number;
    public getWaterfallInsets(): Insets;
    public getSafeInsetTop(): number;
    public getBoundingRects(): List<any>;
    public getSafeInsetRight(): number;
    public unwrap(): DisplayCutout;
    public hashCode(): number;
    public static wrap(param0: Object): DisplayCutoutCompat;
}
