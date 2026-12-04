import X500Principal from '../../../../javax/security/auth/x500/X500Principal';
import IkeIdentification from '../../../../android/net/ipsec/ike/IkeIdentification';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class IkeDerAsn1DnIdentification extends IkeIdentification {
    public static class: Class<IkeDerAsn1DnIdentification>;
    public derAsn1Dn: X500Principal;
    public constructor(param0: X500Principal);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
