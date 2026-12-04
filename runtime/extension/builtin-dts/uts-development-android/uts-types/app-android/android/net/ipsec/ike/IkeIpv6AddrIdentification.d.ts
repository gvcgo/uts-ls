import Inet6Address from '../../../../java/net/Inet6Address';
import IkeIdentification from '../../../../android/net/ipsec/ike/IkeIdentification';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class IkeIpv6AddrIdentification extends IkeIdentification {
    public static class: Class<IkeIpv6AddrIdentification>;
    public ipv6Address: Inet6Address;
    public constructor(param0: Inet6Address);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
