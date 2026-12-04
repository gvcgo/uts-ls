import { Encoding } from '../../android/util/Xml/Encoding';
import AttributeSet from '../../android/util/AttributeSet';
import Class from '../../java/lang/Class';
import ContentHandler from '../../org/xml/sax/ContentHandler';
import Reader from '../../java/io/Reader';
import XmlSerializer from '../../org/xmlpull/v1/XmlSerializer';
import XmlPullParser from '../../org/xmlpull/v1/XmlPullParser';
import InputStream from '../../java/io/InputStream';
export default class Xml {
    public static class: Class<Xml>;
    public static FEATURE_RELAXED: string;
    static Encoding: typeof Encoding;
    public static parse(param0: string, param1: ContentHandler): void;
    public static newPullParser(): XmlPullParser;
    public static asAttributeSet(param0: XmlPullParser): AttributeSet;
    public static findEncodingByName(param0: string): Encoding;
    public static newSerializer(): XmlSerializer;
    public static parse(param0: InputStream, param1: Encoding, param2: ContentHandler): void;
    public static parse(param0: Reader, param1: ContentHandler): void;
}
