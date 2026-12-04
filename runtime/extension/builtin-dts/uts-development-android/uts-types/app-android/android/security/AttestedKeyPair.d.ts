import KeyPair from '../../java/security/KeyPair';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
export default class AttestedKeyPair {
    public static class: Class<AttestedKeyPair>;
    public constructor(param0: KeyPair, param1: List<any>);
    public getKeyPair(): KeyPair;
    public getAttestationRecord(): List<any>;
}
