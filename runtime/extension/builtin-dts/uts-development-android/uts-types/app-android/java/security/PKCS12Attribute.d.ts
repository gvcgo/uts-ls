import Attribute from '../../java/security/KeyStore/Entry/Attribute';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class PKCS12Attribute implements Attribute {
    public static class: Class<PKCS12Attribute>;
    public constructor(param0: number[]);
    public constructor(param0: string, param1: string);
    public getEncoded(): number[];
    public toString(): string;
    public getValue(): string;
    public equals(param0: Object): boolean;
    public getName(): string;
    public hashCode(): number;
}
