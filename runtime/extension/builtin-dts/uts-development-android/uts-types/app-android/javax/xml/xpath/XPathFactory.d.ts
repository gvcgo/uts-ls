import XPath from '../../../javax/xml/xpath/XPath';
import XPathVariableResolver from '../../../javax/xml/xpath/XPathVariableResolver';
import XPathFunctionResolver from '../../../javax/xml/xpath/XPathFunctionResolver';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
export default class XPathFactory {
    public static class: Class<XPathFactory>;
    public static DEFAULT_OBJECT_MODEL_URI: string;
    public static DEFAULT_PROPERTY_NAME: string;
    protected constructor();
    public setFeature(param0: string, param1: boolean): void;
    public setXPathFunctionResolver(param0: XPathFunctionResolver): void;
    public getFeature(param0: string): boolean;
    public isObjectModelSupported(param0: string): boolean;
    public newXPath(): XPath;
    public setXPathVariableResolver(param0: XPathVariableResolver): void;
    public static newInstance(param0: string, param1: string, param2: ClassLoader): XPathFactory;
    public static newInstance(param0: string): XPathFactory;
    public static newInstance(): XPathFactory;
}
