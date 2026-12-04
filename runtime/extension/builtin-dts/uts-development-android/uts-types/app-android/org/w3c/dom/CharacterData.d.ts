import Node from '../../../org/w3c/dom/Node';
import Class from '../../../java/lang/Class';
export default interface CharacterData extends Node {
    deleteData(param0: number, param1: number): void;
    replaceData(param0: number, param1: number, param2: string): void;
    insertData(param0: number, param1: string): void;
    getLength(): number;
    getData(): string;
    setData(param0: string): void;
    substringData(param0: number, param1: number): string;
    appendData(param0: string): void;
}
