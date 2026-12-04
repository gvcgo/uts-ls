import SAXParser from '../../../javax/xml/parsers/SAXParser';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
import Schema from '../../../javax/xml/validation/Schema';
export default class SAXParserFactory {
    public static class: Class<SAXParserFactory>;
    protected constructor();
    public newSAXParser(): SAXParser;
    public setFeature(param0: string, param1: boolean): void;
    public setXIncludeAware(param0: boolean): void;
    public setSchema(param0: Schema): void;
    public isNamespaceAware(): boolean;
    public setNamespaceAware(param0: boolean): void;
    public setValidating(param0: boolean): void;
    public getSchema(): Schema;
    public isValidating(): boolean;
    public getFeature(param0: string): boolean;
    public isXIncludeAware(): boolean;
    public static newInstance(param0: string, param1: ClassLoader): SAXParserFactory;
    public static newInstance(): SAXParserFactory;
}
