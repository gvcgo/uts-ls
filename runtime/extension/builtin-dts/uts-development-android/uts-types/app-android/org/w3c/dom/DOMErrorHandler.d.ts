import DOMError from '../../../org/w3c/dom/DOMError';
import Class from '../../../java/lang/Class';
export default interface DOMErrorHandler {
    handleError(param0: DOMError): boolean;
}
