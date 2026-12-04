import MacBasedPRF from '../../../../net/lingala/zip4j/crypto/PBKDF2/MacBasedPRF';
import AESExtraDataRecord from '../../../../net/lingala/zip4j/model/AESExtraDataRecord';
import AESEngine from '../../../../net/lingala/zip4j/crypto/engine/AESEngine';
import Class from '../../../../java/lang/Class';
import Decrypter from '../../../../net/lingala/zip4j/crypto/Decrypter';
export default class AESDecrypter implements Decrypter {
    public static class: Class<AESDecrypter>;
    public constructor(param0: AESExtraDataRecord, param1: string[], param2: number[], param3: number[], param4: boolean);
    public getCalculatedAuthenticationBytes(param0: number): number[];
    public decryptData(param0: number[], param1: number, param2: number): number;
}
