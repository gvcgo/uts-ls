import Class from '../../../../java/lang/Class';
export default interface DeclHandler {
    externalEntityDecl(param0: string, param1: string, param2: string): void;
    internalEntityDecl(param0: string, param1: string): void;
    elementDecl(param0: string, param1: string): void;
    attributeDecl(param0: string, param1: string, param2: string, param3: string, param4: string): void;
}
