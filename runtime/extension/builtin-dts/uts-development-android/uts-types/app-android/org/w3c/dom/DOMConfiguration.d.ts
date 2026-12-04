import DOMStringList from '../../../org/w3c/dom/DOMStringList';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface DOMConfiguration {
    canSetParameter(param0: string, param1: Object): boolean;
    setParameter(param0: string, param1: Object): void;
    getParameterNames(): DOMStringList;
    getParameter(param0: string): Object;
}
