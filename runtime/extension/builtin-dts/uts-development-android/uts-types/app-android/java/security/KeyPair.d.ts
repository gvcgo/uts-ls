import PrivateKey from '../../java/security/PrivateKey';
import PublicKey from '../../java/security/PublicKey';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class KeyPair implements Serializable {
    public static class: Class<KeyPair>;
    public constructor(param0: PublicKey, param1: PrivateKey);
    public getPrivate(): PrivateKey;
    public getPublic(): PublicKey;
}
