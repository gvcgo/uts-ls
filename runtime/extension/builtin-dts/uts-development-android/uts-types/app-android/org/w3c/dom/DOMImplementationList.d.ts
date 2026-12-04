import Class from '../../../java/lang/Class';
import DOMImplementation from '../../../org/w3c/dom/DOMImplementation';
export default interface DOMImplementationList {
    item(param0: number): DOMImplementation;
    getLength(): number;
}
