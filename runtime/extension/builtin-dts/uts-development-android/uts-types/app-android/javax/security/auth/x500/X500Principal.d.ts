import Serializable from '../../../../java/io/Serializable';
import Principal from '../../../../java/security/Principal';
import Map from '../../../../java/util/Map';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import InputStream from '../../../../java/io/InputStream';
export default class X500Principal implements Principal, Serializable {
    public static class: Class<X500Principal>;
    public static RFC1779: string;
    public static RFC2253: string;
    public static CANONICAL: string;
    public constructor(param0: number[]);
    public constructor(param0: string, param1: Map<any, any>);
    public constructor(param0: InputStream);
    public constructor(param0: string);
    public getEncoded(): number[];
    public toString(): string;
    public equals(param0: Object): boolean;
    public getName(param0: string): string;
    public getName(): string;
    public getName(param0: string, param1: Map<any, any>): string;
    public hashCode(): number;
}
