import Rect from '../../../android/graphics/Rect';
import Drawable from '../../../android/graphics/drawable/Drawable';
import DrawableWrapper from '../../../android/graphics/drawable/DrawableWrapper';
import AttributeSet from '../../../android/util/AttributeSet';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class ScaleDrawable extends DrawableWrapper {
    public static class: Class<ScaleDrawable>;
    public constructor(param0: Drawable, param1: number, param2: number, param3: number);
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): void;
    public getOpacity(): number;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet): void;
    public applyTheme(param0: Theme): void;
    public draw(param0: Canvas): void;
    protected onBoundsChange(param0: Rect): void;
    protected onLevelChange(param0: number): boolean;
}
