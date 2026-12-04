import IkeIdentification from '../../../../android/net/ipsec/ike/IkeIdentification';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Inet4Address from '../../../../java/net/Inet4Address';
export default class IkeIpv4AddrIdentification extends IkeIdentification {
    public static class: Class<IkeIpv4AddrIdentification>;
    public ipv4Address: Inet4Address;
    public constructor(param0: Inet4Address);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
