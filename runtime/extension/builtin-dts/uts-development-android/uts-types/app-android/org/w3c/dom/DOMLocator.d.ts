import Node from '../../../org/w3c/dom/Node';
import Class from '../../../java/lang/Class';
export default interface DOMLocator {
    getByteOffset(): number;
    getUri(): string;
    getLineNumber(): number;
    getUtf16Offset(): number;
    getRelatedNode(): Node;
    getColumnNumber(): number;
}
