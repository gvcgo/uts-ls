import IkeIdentification from '../../../../android/net/ipsec/ike/IkeIdentification';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class IkeKeyIdIdentification extends IkeIdentification {
    public static class: Class<IkeKeyIdIdentification>;
    public keyId: number[];
    public constructor(param0: number[]);
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
