import IkeIdentification from '../../../../android/net/ipsec/ike/IkeIdentification';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class IkeRfc822AddrIdentification extends IkeIdentification {
    public static class: Class<IkeRfc822AddrIdentification>;
    public rfc822Name: string;
    public constructor(param0: string);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
