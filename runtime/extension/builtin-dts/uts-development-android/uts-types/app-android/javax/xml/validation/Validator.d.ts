import ErrorHandler from '../../../org/xml/sax/ErrorHandler';
import LSResourceResolver from '../../../org/w3c/dom/ls/LSResourceResolver';
import Object from '../../../java/lang/Object';
import Result from '../../../javax/xml/transform/Result';
import Class from '../../../java/lang/Class';
import Source from '../../../javax/xml/transform/Source';
export default class Validator {
    public static class: Class<Validator>;
    protected constructor();
    public getResourceResolver(): LSResourceResolver;
    public setResourceResolver(param0: LSResourceResolver): void;
    public setErrorHandler(param0: ErrorHandler): void;
    public validate(param0: Source): void;
    public setFeature(param0: string, param1: boolean): void;
    public getProperty(param0: string): Object;
    public reset(): void;
    public validate(param0: Source, param1: Result): void;
    public getErrorHandler(): ErrorHandler;
    public getFeature(param0: string): boolean;
    public setProperty(param0: string, param1: Object): void;
}
