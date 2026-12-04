import Node from '../../../org/w3c/dom/Node';
import Class from '../../../java/lang/Class';
export default interface NodeList {
    getLength(): number;
    item(param0: number): Node;
}
