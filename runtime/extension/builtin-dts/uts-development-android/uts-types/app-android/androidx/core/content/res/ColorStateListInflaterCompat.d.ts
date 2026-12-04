import ColorStateList from '../../../../android/content/res/ColorStateList';
import AttributeSet from '../../../../android/util/AttributeSet';
import Class from '../../../../java/lang/Class';
import Theme from '../../../../android/content/res/Resources/Theme';
import TypedArray from '../../../../android/content/res/TypedArray';
import Resources from '../../../../android/content/res/Resources';
import XmlPullParser from '../../../../org/xmlpull/v1/XmlPullParser';
export default class ColorStateListInflaterCompat {
    public static class: Class<ColorStateListInflaterCompat>;
    public static createFromXml(param0: Resources, param1: XmlPullParser, param2: Theme): ColorStateList;
    public static inflate(param0: Resources, param1: number, param2: Theme): ColorStateList;
    public static createFromXmlInner(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): ColorStateList;
}
