import OutputStream from '../../../java/io/OutputStream';
import UniversalDetector from '../../../org/mozilla/universalchardet/UniversalDetector';
import Class from '../../../java/lang/Class';
export default class EncodingDetectorOutputStream extends OutputStream {
    public static class: Class<EncodingDetectorOutputStream>;
    public constructor(param0: OutputStream);
    public flush(): void;
    public write(param0: number[]): void;
    public getDetectedCharset(): string;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
