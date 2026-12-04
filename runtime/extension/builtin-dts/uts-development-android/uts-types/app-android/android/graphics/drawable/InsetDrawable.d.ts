import Rect from '../../../android/graphics/Rect';
import Insets from '../../../android/graphics/Insets';
import Drawable from '../../../android/graphics/drawable/Drawable';
import DrawableWrapper from '../../../android/graphics/drawable/DrawableWrapper';
import Outline from '../../../android/graphics/Outline';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class InsetDrawable extends DrawableWrapper {
    public static class: Class<InsetDrawable>;
    public constructor(param0: Drawable, param1: number);
    public constructor(param0: Drawable, param1: number, param2: number, param3: number, param4: number);
    public constructor(param0: Drawable, param1: number);
    public constructor(param0: Drawable, param1: number, param2: number, param3: number, param4: number);
    public getOpticalInsets(): Insets;
    public getIntrinsicWidth(): number;
    public getPadding(param0: Rect): boolean;
    public getIntrinsicHeight(): number;
    protected onBoundsChange(param0: Rect): void;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): void;
    public getOpacity(): number;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet): void;
    public applyTheme(param0: Theme): void;
    public getOutline(param0: Outline): void;
}
