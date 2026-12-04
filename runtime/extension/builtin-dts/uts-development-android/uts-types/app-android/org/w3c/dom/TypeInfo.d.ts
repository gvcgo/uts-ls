import Class from '../../../java/lang/Class';
export default interface TypeInfo {
    static DERIVATION_UNION: number;
    static DERIVATION_EXTENSION: number;
    static DERIVATION_RESTRICTION: number;
    static DERIVATION_LIST: number;
    getTypeNamespace(): string;
    getTypeName(): string;
    isDerivedFrom(param0: string, param1: string, param2: number): boolean;
}
