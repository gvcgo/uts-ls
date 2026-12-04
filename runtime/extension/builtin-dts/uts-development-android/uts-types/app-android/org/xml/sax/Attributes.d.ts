import Class from '../../../java/lang/Class';
export default interface Attributes {
    getIndex(param0: string, param1: string): number;
    getValue(param0: string, param1: string): string;
    getType(param0: string, param1: string): string;
    getQName(param0: number): string;
    getIndex(param0: string): number;
    getValue(param0: number): string;
    getLength(): number;
    getURI(param0: number): string;
    getType(param0: number): string;
    getValue(param0: string): string;
    getLocalName(param0: number): string;
    getType(param0: string): string;
}
