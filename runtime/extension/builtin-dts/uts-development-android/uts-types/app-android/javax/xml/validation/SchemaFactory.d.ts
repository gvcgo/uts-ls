import URL from '../../../java/net/URL';
import Source from '../../../javax/xml/transform/Source';
import Schema from '../../../javax/xml/validation/Schema';
import File from '../../../java/io/File';
import ErrorHandler from '../../../org/xml/sax/ErrorHandler';
import LSResourceResolver from '../../../org/w3c/dom/ls/LSResourceResolver';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
export default class SchemaFactory {
    public static class: Class<SchemaFactory>;
    protected constructor();
    public getResourceResolver(): LSResourceResolver;
    public newSchema(): Schema;
    public setResourceResolver(param0: LSResourceResolver): void;
    public setErrorHandler(param0: ErrorHandler): void;
    public isSchemaLanguageSupported(param0: string): boolean;
    public setFeature(param0: string, param1: boolean): void;
    public getProperty(param0: string): Object;
    public setProperty(param0: string, param1: Object): void;
    public newSchema(param0: File): Schema;
    public newSchema(param0: Source[]): Schema;
    public newSchema(param0: Source): Schema;
    public newSchema(param0: URL): Schema;
    public getFeature(param0: string): boolean;
    public getErrorHandler(): ErrorHandler;
    public static newInstance(param0: string, param1: string, param2: ClassLoader): SchemaFactory;
    public static newInstance(param0: string): SchemaFactory;
}
