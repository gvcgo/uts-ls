import Node from '../../../../org/w3c/dom/Node';
import Class from '../../../../java/lang/Class';
import Source from '../../../../javax/xml/transform/Source';
export default class DOMSource implements Source {
    public static class: Class<DOMSource>;
    public static FEATURE: string;
    public constructor();
    public constructor(param0: Node, param1: string);
    public constructor(param0: Node);
    public getSystemId(): string;
    public getNode(): Node;
    public setSystemId(param0: string): void;
    public setNode(param0: Node): void;
}
