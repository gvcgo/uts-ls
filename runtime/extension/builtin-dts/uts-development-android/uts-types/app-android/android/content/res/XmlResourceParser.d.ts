import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import AutoCloseable from '../../../java/lang/AutoCloseable';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default interface XmlResourceParser extends XmlPullParser, AttributeSet, AutoCloseable {
    getAttributeNamespace(param0: number): string;
    close(): void;
}
