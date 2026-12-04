import ZipCryptoEngine from '../../../../net/lingala/zip4j/crypto/engine/ZipCryptoEngine';
import Encrypter from '../../../../net/lingala/zip4j/crypto/Encrypter';
import Class from '../../../../java/lang/Class';
export default class StandardEncrypter implements Encrypter {
    public static class: Class<StandardEncrypter>;
    public constructor(param0: string[], param1: number, param2: boolean);
    public encryptData(param0: number[], param1: number, param2: number): number;
    public encryptData(param0: number[]): number;
    protected encryptByte(param0: number): number;
    protected generateRandomBytes(): number[];
    public getHeaderBytes(): number[];
}
