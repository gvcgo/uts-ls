import InputSource from '../../../org/xml/sax/InputSource';
import AttributeList from '../../../org/xml/sax/AttributeList';
import Locator from '../../../org/xml/sax/Locator';
import SAXParseException from '../../../org/xml/sax/SAXParseException';
import ErrorHandler from '../../../org/xml/sax/ErrorHandler';
import DTDHandler from '../../../org/xml/sax/DTDHandler';
import DocumentHandler from '../../../org/xml/sax/DocumentHandler';
import Class from '../../../java/lang/Class';
import EntityResolver from '../../../org/xml/sax/EntityResolver';
export default class HandlerBase implements EntityResolver, DTDHandler, DocumentHandler, ErrorHandler {
    public static class: Class<HandlerBase>;
    public constructor();
    public fatalError(param0: SAXParseException): void;
    public ignorableWhitespace(param0: string[], param1: number, param2: number): void;
    public unparsedEntityDecl(param0: string, param1: string, param2: string, param3: string): void;
    public endDocument(): void;
    public characters(param0: string[], param1: number, param2: number): void;
    public processingInstruction(param0: string, param1: string): void;
    public startElement(param0: string, param1: AttributeList): void;
    public startDocument(): void;
    public setDocumentLocator(param0: Locator): void;
    public endElement(param0: string): void;
    public resolveEntity(param0: string, param1: string): InputSource;
    public error(param0: SAXParseException): void;
    public warning(param0: SAXParseException): void;
    public notationDecl(param0: string, param1: string, param2: string): void;
}
