import SaProposal from '../../../../android/net/ipsec/ike/SaProposal';
import List from '../../../../java/util/List';
import Set from '../../../../java/util/Set';
import Builder from '../../../../android/net/ipsec/ike/IkeSaProposal/Builder';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class IkeSaProposal extends SaProposal {
    public static class: Class<IkeSaProposal>;
    static Builder: typeof Builder;
    public constructor();
    public getPseudorandomFunctions(): List<any>;
    public equals(param0: Object): boolean;
    public hashCode(): number;
    public static getSupportedEncryptionAlgorithms(): Set<any>;
    public static getSupportedPseudorandomFunctions(): Set<any>;
    public static getSupportedIntegrityAlgorithms(): Set<any>;
}
