import Key from '../../java/security/Key';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Cipher from '../../javax/crypto/Cipher';
import Serializable from '../../java/io/Serializable';
export default class SealedObject implements Serializable {
    public static class: Class<SealedObject>;
    protected encodedParams: number[];
    protected constructor(param0: SealedObject);
    public constructor(param0: Serializable, param1: Cipher);
    public getObject(param0: Cipher): Object;
    public getObject(param0: Key, param1: string): Object;
    public getObject(param0: Key): Object;
    public getAlgorithm(): string;
}
