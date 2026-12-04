import Class from '../../../java/lang/Class';
export default interface Checksum {
    getValue(): number;
    update(param0: number[], param1: number, param2: number): void;
    reset(): void;
    update(param0: number): void;
}
