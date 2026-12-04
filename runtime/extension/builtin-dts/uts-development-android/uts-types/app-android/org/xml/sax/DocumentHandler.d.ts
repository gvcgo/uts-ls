import AttributeList from '../../../org/xml/sax/AttributeList';
import Class from '../../../java/lang/Class';
import Locator from '../../../org/xml/sax/Locator';
export default interface DocumentHandler {
    startDocument(): void;
    setDocumentLocator(param0: Locator): void;
    endElement(param0: string): void;
    ignorableWhitespace(param0: string[], param1: number, param2: number): void;
    endDocument(): void;
    characters(param0: string[], param1: number, param2: number): void;
    processingInstruction(param0: string, param1: string): void;
    startElement(param0: string, param1: AttributeList): void;
}
