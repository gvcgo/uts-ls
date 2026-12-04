import Node from '../../../org/w3c/dom/Node';
import Class from '../../../java/lang/Class';
export default interface ProcessingInstruction extends Node {
    getTarget(): string;
    getData(): string;
    setData(param0: string): void;
}
