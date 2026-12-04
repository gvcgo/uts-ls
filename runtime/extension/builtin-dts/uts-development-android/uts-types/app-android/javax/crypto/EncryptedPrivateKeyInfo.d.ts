import Key from '../../java/security/Key';
import PKCS8EncodedKeySpec from '../../java/security/spec/PKCS8EncodedKeySpec';
import Class from '../../java/lang/Class';
import Cipher from '../../javax/crypto/Cipher';
import AlgorithmParameters from '../../java/security/AlgorithmParameters';
import Provider from '../../java/security/Provider';
export default class EncryptedPrivateKeyInfo {
    public static class: Class<EncryptedPrivateKeyInfo>;
    public constructor(param0: AlgorithmParameters, param1: number[]);
    public constructor(param0: number[]);
    public constructor(param0: string, param1: number[]);
    public getEncryptedData(): number[];
    public getEncoded(): number[];
    public getKeySpec(param0: Key): PKCS8EncodedKeySpec;
    public getAlgName(): string;
    public getKeySpec(param0: Key, param1: string): PKCS8EncodedKeySpec;
    public getAlgParameters(): AlgorithmParameters;
    public getKeySpec(param0: Cipher): PKCS8EncodedKeySpec;
    public getKeySpec(param0: Key, param1: Provider): PKCS8EncodedKeySpec;
}
