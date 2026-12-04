import Pattern from '../../../android/media/MediaCodec/CryptoInfo/Pattern';
import Class from '../../../java/lang/Class';
export default class CryptoInfo {
    public static class: Class<CryptoInfo>;
    public numBytesOfEncryptedData: number[];
    public mode: number;
    public key: number[];
    public numBytesOfClearData: number[];
    public numSubSamples: number;
    public iv: number[];
    static Pattern: typeof Pattern;
    public constructor();
    public toString(): string;
    public set(param0: number, param1: number[], param2: number[], param3: number[], param4: number[], param5: number): void;
    public getPattern(): Pattern;
    public setPattern(param0: Pattern): void;
}
