import Node from '../../../org/w3c/dom/Node';
import Class from '../../../java/lang/Class';
export default interface Entity extends Node {
    getNotationName(): string;
    getSystemId(): string;
    getXmlVersion(): string;
    getInputEncoding(): string;
    getPublicId(): string;
    getXmlEncoding(): string;
}
