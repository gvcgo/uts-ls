import InputSource from '../../../org/xml/sax/InputSource';
import File from '../../../java/io/File';
import Schema from '../../../javax/xml/validation/Schema';
import ErrorHandler from '../../../org/xml/sax/ErrorHandler';
import Document from '../../../org/w3c/dom/Document';
import Class from '../../../java/lang/Class';
import DOMImplementation from '../../../org/w3c/dom/DOMImplementation';
import EntityResolver from '../../../org/xml/sax/EntityResolver';
import InputStream from '../../../java/io/InputStream';
export default class DocumentBuilder {
    public static class: Class<DocumentBuilder>;
    protected constructor();
    public getDOMImplementation(): DOMImplementation;
    public parse(param0: File): Document;
    public setEntityResolver(param0: EntityResolver): void;
    public setErrorHandler(param0: ErrorHandler): void;
    public parse(param0: string): Document;
    public parse(param0: InputSource): Document;
    public parse(param0: InputStream): Document;
    public isNamespaceAware(): boolean;
    public parse(param0: InputStream, param1: string): Document;
    public reset(): void;
    public getSchema(): Schema;
    public isValidating(): boolean;
    public newDocument(): Document;
    public isXIncludeAware(): boolean;
}
