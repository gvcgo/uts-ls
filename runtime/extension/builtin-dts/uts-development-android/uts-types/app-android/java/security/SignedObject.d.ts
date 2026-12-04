import PrivateKey from '../../java/security/PrivateKey';
import Signature from '../../java/security/Signature';
import Object from '../../java/lang/Object';
import PublicKey from '../../java/security/PublicKey';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class SignedObject implements Serializable {
    public static class: Class<SignedObject>;
    public constructor(param0: Serializable, param1: PrivateKey, param2: Signature);
    public getSignature(): number[];
    public getObject(): Object;
    public verify(param0: PublicKey, param1: Signature): boolean;
    public getAlgorithm(): string;
}
