import AttributeSet from '../../../../android/util/AttributeSet';
import Shader from '../../../../android/graphics/Shader';
import Class from '../../../../java/lang/Class';
import Theme from '../../../../android/content/res/Resources/Theme';
import { TileMode } from '../../../../android/graphics/Shader/TileMode';
import ColorStops from '../../../../androidx/core/content/res/GradientColorInflaterCompat/ColorStops';
import Resources from '../../../../android/content/res/Resources';
import XmlPullParser from '../../../../org/xmlpull/v1/XmlPullParser';
export default class GradientColorInflaterCompat {
    public static class: Class<GradientColorInflaterCompat>;
    public static createFromXmlInner(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): Shader;
    public static createFromXml(param0: Resources, param1: XmlPullParser, param2: Theme): Shader;
}
