import NodeList from '../../../org/w3c/dom/NodeList';
import Node from '../../../org/w3c/dom/Node';
import TypeInfo from '../../../org/w3c/dom/TypeInfo';
import Class from '../../../java/lang/Class';
import Attr from '../../../org/w3c/dom/Attr';
export default interface Element extends Node {
    setAttributeNode(param0: Attr): Attr;
    setAttribute(param0: string, param1: string): void;
    setAttributeNodeNS(param0: Attr): Attr;
    getSchemaTypeInfo(): TypeInfo;
    getElementsByTagName(param0: string): NodeList;
    hasAttribute(param0: string): boolean;
    getAttributeNS(param0: string, param1: string): string;
    setIdAttributeNS(param0: string, param1: string, param2: boolean): void;
    setAttributeNS(param0: string, param1: string, param2: string): void;
    getTagName(): string;
    removeAttribute(param0: string): void;
    removeAttributeNode(param0: Attr): Attr;
    hasAttributeNS(param0: string, param1: string): boolean;
    getElementsByTagNameNS(param0: string, param1: string): NodeList;
    removeAttributeNS(param0: string, param1: string): void;
    setIdAttributeNode(param0: Attr, param1: boolean): void;
    getAttribute(param0: string): string;
    getAttributeNode(param0: string): Attr;
    getAttributeNodeNS(param0: string, param1: string): Attr;
    setIdAttribute(param0: string, param1: boolean): void;
}
