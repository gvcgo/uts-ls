import Class from '../../../java/lang/Class';
export default interface NameList {
    getNamespaceURI(param0: number): string;
    getLength(): number;
    containsNS(param0: string, param1: string): boolean;
    getName(param0: number): string;
    contains(param0: string): boolean;
}
