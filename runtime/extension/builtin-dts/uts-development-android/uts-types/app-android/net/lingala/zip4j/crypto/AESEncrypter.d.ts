import MacBasedPRF from '../../../../net/lingala/zip4j/crypto/PBKDF2/MacBasedPRF';
import SecureRandom from '../../../../java/security/SecureRandom';
import Encrypter from '../../../../net/lingala/zip4j/crypto/Encrypter';
import AESEngine from '../../../../net/lingala/zip4j/crypto/engine/AESEngine';
import Class from '../../../../java/lang/Class';
import { AesKeyStrength } from '../../../../net/lingala/zip4j/model/enums/AesKeyStrength';
export default class AESEncrypter implements Encrypter {
    public static class: Class<AESEncrypter>;
    public constructor(param0: string[], param1: AesKeyStrength, param2: boolean);
    public encryptData(param0: number[], param1: number, param2: number): number;
    public encryptData(param0: number[]): number;
    public getDerivedPasswordVerifier(): number[];
    public getSaltBytes(): number[];
    public getFinalMac(): number[];
}
