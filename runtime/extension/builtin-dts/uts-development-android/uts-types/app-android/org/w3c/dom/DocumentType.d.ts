import Node from '../../../org/w3c/dom/Node';
import NamedNodeMap from '../../../org/w3c/dom/NamedNodeMap';
import Class from '../../../java/lang/Class';
export default interface DocumentType extends Node {
    getNotations(): NamedNodeMap;
    getInternalSubset(): string;
    getName(): string;
    getSystemId(): string;
    getEntities(): NamedNodeMap;
    getPublicId(): string;
}
