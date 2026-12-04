import UniversalDetector from '../../../org/mozilla/universalchardet/UniversalDetector';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class EncodingDetectorInputStream extends InputStream {
    public static class: Class<EncodingDetectorInputStream>;
    public constructor(param0: InputStream);
    public read(param0: number[]): number;
    public read(): number;
    public skip(param0: number): number;
    public close(): void;
    public mark(param0: number): void;
    public available(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public getDetectedCharset(): string;
    public markSupported(): boolean;
}
