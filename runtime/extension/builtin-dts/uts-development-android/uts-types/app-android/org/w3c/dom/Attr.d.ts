import Element from '../../../org/w3c/dom/Element';
import Node from '../../../org/w3c/dom/Node';
import TypeInfo from '../../../org/w3c/dom/TypeInfo';
import Class from '../../../java/lang/Class';
export default interface Attr extends Node {
    isId(): boolean;
    getValue(): string;
    getName(): string;
    getSchemaTypeInfo(): TypeInfo;
    getSpecified(): boolean;
    setValue(param0: string): void;
    getOwnerElement(): Element;
}
