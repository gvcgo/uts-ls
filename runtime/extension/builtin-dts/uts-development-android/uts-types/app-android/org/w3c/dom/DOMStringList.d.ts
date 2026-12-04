import Class from '../../../java/lang/Class';
export default interface DOMStringList {
    getLength(): number;
    item(param0: number): string;
    contains(param0: string): boolean;
}
