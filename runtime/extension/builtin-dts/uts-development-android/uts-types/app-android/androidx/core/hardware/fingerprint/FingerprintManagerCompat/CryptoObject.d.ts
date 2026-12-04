import Signature from '../../../../../java/security/Signature';
import Mac from '../../../../../javax/crypto/Mac';
import Class from '../../../../../java/lang/Class';
import Cipher from '../../../../../javax/crypto/Cipher';
export default class CryptoObject {
    public static class: Class<CryptoObject>;
    public constructor(param0: Cipher);
    public constructor(param0: Mac);
    public constructor(param0: Signature);
    public getSignature(): Signature;
    public getCipher(): Cipher;
    public getMac(): Mac;
}
