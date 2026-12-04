import ErrorHandler from '../../../org/xml/sax/ErrorHandler';
import TypeInfoProvider from '../../../javax/xml/validation/TypeInfoProvider';
import LSResourceResolver from '../../../org/w3c/dom/ls/LSResourceResolver';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ContentHandler from '../../../org/xml/sax/ContentHandler';
export default class ValidatorHandler implements ContentHandler {
    public static class: Class<ValidatorHandler>;
    protected constructor();
    public getResourceResolver(): LSResourceResolver;
    public setResourceResolver(param0: LSResourceResolver): void;
    public getContentHandler(): ContentHandler;
    public setErrorHandler(param0: ErrorHandler): void;
    public getTypeInfoProvider(): TypeInfoProvider;
    public setFeature(param0: string, param1: boolean): void;
    public getProperty(param0: string): Object;
    public setContentHandler(param0: ContentHandler): void;
    public getErrorHandler(): ErrorHandler;
    public getFeature(param0: string): boolean;
    public setProperty(param0: string, param1: Object): void;
}
