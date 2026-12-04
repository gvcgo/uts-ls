import ShapeDrawable from '../../../android/graphics/drawable/ShapeDrawable';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class PaintDrawable extends ShapeDrawable {
    public static class: Class<PaintDrawable>;
    public constructor(param0: number);
    public constructor();
    public setCornerRadius(param0: number): void;
    protected inflateTag(param0: string, param1: Resources, param2: XmlPullParser, param3: AttributeSet): boolean;
    public setCornerRadii(param0: number[]): void;
}
