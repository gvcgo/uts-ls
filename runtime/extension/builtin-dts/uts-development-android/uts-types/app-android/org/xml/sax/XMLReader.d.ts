import InputSource from '../../../org/xml/sax/InputSource';
import ErrorHandler from '../../../org/xml/sax/ErrorHandler';
import DTDHandler from '../../../org/xml/sax/DTDHandler';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ContentHandler from '../../../org/xml/sax/ContentHandler';
import EntityResolver from '../../../org/xml/sax/EntityResolver';
export default interface XMLReader {
    getDTDHandler(): DTDHandler;
    setEntityResolver(param0: EntityResolver): void;
    setErrorHandler(param0: ErrorHandler): void;
    setFeature(param0: string, param1: boolean): void;
    getProperty(param0: string): Object;
    parse(param0: string): void;
    parse(param0: InputSource): void;
    getEntityResolver(): EntityResolver;
    setContentHandler(param0: ContentHandler): void;
    setProperty(param0: string, param1: Object): void;
    setDTDHandler(param0: DTDHandler): void;
    getContentHandler(): ContentHandler;
    getFeature(param0: string): boolean;
    getErrorHandler(): ErrorHandler;
}
