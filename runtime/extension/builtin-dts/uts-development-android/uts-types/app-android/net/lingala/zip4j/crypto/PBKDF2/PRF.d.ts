import Class from '../../../../../java/lang/Class';
export default interface PRF {
    init(param0: number[]): void;
    getHLen(): number;
    doFinal(param0: number[]): number[];
}
