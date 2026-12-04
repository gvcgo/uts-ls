import Builder from '../../../../java/nio/file/attribute/AclEntry/Builder';
import UserPrincipal from '../../../../java/nio/file/attribute/UserPrincipal';
import { AclEntryType } from '../../../../java/nio/file/attribute/AclEntryType';
import Set from '../../../../java/util/Set';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AclEntry {
    public static class: Class<AclEntry>;
    static Builder: typeof Builder;
    public toString(): string;
    public equals(param0: Object): boolean;
    public permissions(): Set<any>;
    public principal(): UserPrincipal;
    public type(): AclEntryType;
    public flags(): Set<any>;
    public hashCode(): number;
    public static newBuilder(): Builder;
    public static newBuilder(param0: AclEntry): Builder;
}
