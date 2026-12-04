import Class from '../../../../java/lang/Class';
export default interface ViewTypeLookup {
    globalToLocal(param0: number): number;
    localToGlobal(param0: number): number;
    dispose(): void;
}
