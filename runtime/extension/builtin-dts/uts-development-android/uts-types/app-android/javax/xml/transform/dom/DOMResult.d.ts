import Node from '../../../../org/w3c/dom/Node';
import Class from '../../../../java/lang/Class';
import Result from '../../../../javax/xml/transform/Result';
export default class DOMResult implements Result {
    public static class: Class<DOMResult>;
    public static FEATURE: string;
    public constructor();
    public constructor(param0: Node, param1: Node);
    public constructor(param0: Node, param1: string);
    public constructor(param0: Node);
    public constructor(param0: Node, param1: Node, param2: string);
    public setNextSibling(param0: Node): void;
    public getNextSibling(): Node;
    public getSystemId(): string;
    public getNode(): Node;
    public setSystemId(param0: string): void;
    public setNode(param0: Node): void;
}
