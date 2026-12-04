import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import DOMLocator from '../../../org/w3c/dom/DOMLocator';
export default interface DOMError {
    static SEVERITY_FATAL_ERROR: number;
    static SEVERITY_ERROR: number;
    static SEVERITY_WARNING: number;
    getSeverity(): number;
    getRelatedException(): Object;
    getType(): string;
    getRelatedData(): Object;
    getMessage(): string;
    getLocation(): DOMLocator;
}
