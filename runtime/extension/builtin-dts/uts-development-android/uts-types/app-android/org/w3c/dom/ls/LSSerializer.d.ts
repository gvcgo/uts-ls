import DOMConfiguration from '../../../../org/w3c/dom/DOMConfiguration';
import LSOutput from '../../../../org/w3c/dom/ls/LSOutput';
import Node from '../../../../org/w3c/dom/Node';
import Class from '../../../../java/lang/Class';
export default interface LSSerializer {
    writeToString(param0: Node): string;
    setNewLine(param0: string): void;
    writeToURI(param0: Node, param1: string): boolean;
    getDomConfig(): DOMConfiguration;
    getNewLine(): string;
    write(param0: Node, param1: LSOutput): boolean;
}
