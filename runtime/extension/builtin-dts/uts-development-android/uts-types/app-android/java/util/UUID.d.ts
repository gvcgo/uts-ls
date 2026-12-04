import Serializable from '../../java/io/Serializable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparable from '../../java/lang/Comparable';
export default class UUID implements Serializable, Comparable {
    public static class: Class<UUID>;
    public constructor(param0: number, param1: number);
    public getMostSignificantBits(): number;
    public toString(): string;
    public node(): number;
    public equals(param0: Object): boolean;
    public timestamp(): number;
    public clockSequence(): number;
    public compareTo(param0: UUID): number;
    public version(): number;
    public getLeastSignificantBits(): number;
    public compareTo(param0: Object): number;
    public variant(): number;
    public hashCode(): number;
    public static randomUUID(): UUID;
    public static fromString(param0: string): UUID;
    public static nameUUIDFromBytes(param0: number[]): UUID;
}
