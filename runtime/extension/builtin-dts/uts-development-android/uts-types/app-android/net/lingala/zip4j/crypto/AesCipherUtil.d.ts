import MacBasedPRF from '../../../../net/lingala/zip4j/crypto/PBKDF2/MacBasedPRF';
import AESEngine from '../../../../net/lingala/zip4j/crypto/engine/AESEngine';
import Class from '../../../../java/lang/Class';
import { AesKeyStrength } from '../../../../net/lingala/zip4j/model/enums/AesKeyStrength';
export default class AesCipherUtil {
    public static class: Class<AesCipherUtil>;
    public constructor();
    public static derivePasswordBasedKey(param0: number[], param1: string[], param2: AesKeyStrength, param3: boolean): number[];
    public static derivePasswordVerifier(param0: number[], param1: AesKeyStrength): number[];
    public static getAESEngine(param0: number[], param1: AesKeyStrength): AESEngine;
    public static prepareBuffAESIVBytes(param0: number[], param1: number): void;
    public static getMacBasedPRF(param0: number[], param1: AesKeyStrength): MacBasedPRF;
}
