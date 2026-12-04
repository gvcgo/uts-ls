import Node from '../../../org/w3c/dom/Node';
import Class from '../../../java/lang/Class';
export default interface NamedNodeMap {
    removeNamedItemNS(param0: string, param1: string): Node;
    getNamedItemNS(param0: string, param1: string): Node;
    setNamedItemNS(param0: Node): Node;
    getLength(): number;
    getNamedItem(param0: string): Node;
    setNamedItem(param0: Node): Node;
    removeNamedItem(param0: string): Node;
    item(param0: number): Node;
}
