import Node from '../../../org/w3c/dom/Node';
import Class from '../../../java/lang/Class';
export default interface Notation extends Node {
    getSystemId(): string;
    getPublicId(): string;
}
