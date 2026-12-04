import InputSource from '../../../org/xml/sax/InputSource';
import ErrorHandler from '../../../org/xml/sax/ErrorHandler';
import DTDHandler from '../../../org/xml/sax/DTDHandler';
import Locale from '../../../java/util/Locale';
import DocumentHandler from '../../../org/xml/sax/DocumentHandler';
import Class from '../../../java/lang/Class';
import EntityResolver from '../../../org/xml/sax/EntityResolver';
export default interface Parser {
    setEntityResolver(param0: EntityResolver): void;
    setErrorHandler(param0: ErrorHandler): void;
    setLocale(param0: Locale): void;
    setDocumentHandler(param0: DocumentHandler): void;
    parse(param0: string): void;
    parse(param0: InputSource): void;
    setDTDHandler(param0: DTDHandler): void;
}
