import Class from '../../../java/lang/Class';
export default interface SynthesisCallback {
    hasFinished(): boolean;
    error(): void;
    error(param0: number): void;
    hasStarted(): boolean;
    audioAvailable(param0: number[], param1: number, param2: number): number;
    start(param0: number, param1: number, param2: number): number;
    rangeStart(param0: number, param1: number, param2: number): void;
    getMaxBufferSize(): number;
    done(): number;
}
