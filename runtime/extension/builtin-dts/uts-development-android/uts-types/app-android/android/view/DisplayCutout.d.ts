import Rect from '../../android/graphics/Rect';
import Path from '../../android/graphics/Path';
import List from '../../java/util/List';
import Insets from '../../android/graphics/Insets';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DisplayCutout {
    public static class: Class<DisplayCutout>;
    public constructor(param0: Rect, param1: List<any>);
    public constructor(param0: Insets, param1: Rect, param2: Rect, param3: Rect, param4: Rect);
    public constructor(param0: Insets, param1: Rect, param2: Rect, param3: Rect, param4: Rect, param5: Insets);
    public toString(): string;
    public getSafeInsetBottom(): number;
    public getWaterfallInsets(): Insets;
    public equals(param0: Object): boolean;
    public getSafeInsetLeft(): number;
    public getBoundingRectBottom(): Rect;
    public getSafeInsetTop(): number;
    public getBoundingRectLeft(): Rect;
    public getBoundingRectTop(): Rect;
    public getBoundingRects(): List<any>;
    public getBoundingRectRight(): Rect;
    public getCutoutPath(): Path;
    public getSafeInsetRight(): number;
    public hashCode(): number;
}
