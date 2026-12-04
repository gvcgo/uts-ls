import PRF from '../../../../../net/lingala/zip4j/crypto/PBKDF2/PRF';
import ByteArrayOutputStream from '../../../../../java/io/ByteArrayOutputStream';
import Mac from '../../../../../javax/crypto/Mac';
import Class from '../../../../../java/lang/Class';
export default class MacBasedPRF implements PRF {
    public static class: Class<MacBasedPRF>;
    public constructor(param0: string);
    public doFinal(): number[];
    public init(param0: number[]): void;
    public update(param0: number[], param1: number, param2: number): void;
    public doFinal(param0: number[]): number[];
    public getHLen(): number;
    public doFinal(param0: number): number[];
    public update(param0: number[]): void;
}
