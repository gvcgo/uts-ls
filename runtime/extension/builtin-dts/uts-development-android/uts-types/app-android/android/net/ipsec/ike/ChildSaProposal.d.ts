import SaProposal from '../../../../android/net/ipsec/ike/SaProposal';
import Set from '../../../../java/util/Set';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Builder from '../../../../android/net/ipsec/ike/ChildSaProposal/Builder';
export default class ChildSaProposal extends SaProposal {
    public static class: Class<ChildSaProposal>;
    static Builder: typeof Builder;
    public constructor();
    public equals(param0: Object): boolean;
    public hashCode(): number;
    public static getSupportedEncryptionAlgorithms(): Set<any>;
    public static getSupportedIntegrityAlgorithms(): Set<any>;
}
