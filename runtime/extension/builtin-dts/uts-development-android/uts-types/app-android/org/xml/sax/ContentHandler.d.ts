import Attributes from '../../../org/xml/sax/Attributes';
import Class from '../../../java/lang/Class';
import Locator from '../../../org/xml/sax/Locator';
export default interface ContentHandler {
    startElement(param0: string, param1: string, param2: string, param3: Attributes): void;
    startDocument(): void;
    setDocumentLocator(param0: Locator): void;
    endPrefixMapping(param0: string): void;
    startPrefixMapping(param0: string, param1: string): void;
    ignorableWhitespace(param0: string[], param1: number, param2: number): void;
    endDocument(): void;
    endElement(param0: string, param1: string, param2: string): void;
    characters(param0: string[], param1: number, param2: number): void;
    processingInstruction(param0: string, param1: string): void;
    skippedEntity(param0: string): void;
}
