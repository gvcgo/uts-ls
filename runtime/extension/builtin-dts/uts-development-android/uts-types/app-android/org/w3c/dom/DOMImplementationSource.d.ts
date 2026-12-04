import DOMImplementationList from '../../../org/w3c/dom/DOMImplementationList';
import Class from '../../../java/lang/Class';
import DOMImplementation from '../../../org/w3c/dom/DOMImplementation';
export default interface DOMImplementationSource {
    getDOMImplementationList(param0: string): DOMImplementationList;
    getDOMImplementation(param0: string): DOMImplementation;
}
