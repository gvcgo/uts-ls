import Class from '../../../java/lang/Class';
export default interface DTDHandler {
    unparsedEntityDecl(param0: string, param1: string, param2: string, param3: string): void;
    notationDecl(param0: string, param1: string, param2: string): void;
}
