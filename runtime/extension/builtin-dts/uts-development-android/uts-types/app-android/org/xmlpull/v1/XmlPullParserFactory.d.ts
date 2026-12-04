import Class from '../../../java/lang/Class';
import HashMap from '../../../java/util/HashMap';
import XmlSerializer from '../../../org/xmlpull/v1/XmlSerializer';
import ArrayList from '../../../java/util/ArrayList';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class XmlPullParserFactory {
    public static class: Class<XmlPullParserFactory>;
    protected parserClasses: ArrayList<any>;
    protected serializerClasses: ArrayList<any>;
    protected features: HashMap<any, any>;
    protected classNamesLocation: string;
    public static PROPERTY_NAME: string;
    protected constructor();
    public setFeature(param0: string, param1: boolean): void;
    public newSerializer(): XmlSerializer;
    public newPullParser(): XmlPullParser;
    public isNamespaceAware(): boolean;
    public setNamespaceAware(param0: boolean): void;
    public setValidating(param0: boolean): void;
    public isValidating(): boolean;
    public getFeature(param0: string): boolean;
    public static newInstance(param0: string, param1: Class<any>): XmlPullParserFactory;
    public static newInstance(): XmlPullParserFactory;
}
