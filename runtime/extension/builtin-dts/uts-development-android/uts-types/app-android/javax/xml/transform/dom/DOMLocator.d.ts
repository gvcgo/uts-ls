import SourceLocator from '../../../../javax/xml/transform/SourceLocator';
import Node from '../../../../org/w3c/dom/Node';
import Class from '../../../../java/lang/Class';
export default interface DOMLocator extends SourceLocator {
    getOriginatingNode(): Node;
}
