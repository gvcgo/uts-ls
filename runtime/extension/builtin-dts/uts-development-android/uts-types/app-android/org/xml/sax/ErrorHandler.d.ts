import SAXParseException from '../../../org/xml/sax/SAXParseException';
import Class from '../../../java/lang/Class';
export default interface ErrorHandler {
    fatalError(param0: SAXParseException): void;
    error(param0: SAXParseException): void;
    warning(param0: SAXParseException): void;
}
