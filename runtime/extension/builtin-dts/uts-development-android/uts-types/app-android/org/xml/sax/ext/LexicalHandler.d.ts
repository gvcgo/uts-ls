import Class from '../../../../java/lang/Class';
export default interface LexicalHandler {
    endCDATA(): void;
    startEntity(param0: string): void;
    endDTD(): void;
    comment(param0: string[], param1: number, param2: number): void;
    startDTD(param0: string, param1: string, param2: string): void;
    startCDATA(): void;
    endEntity(param0: string): void;
}
