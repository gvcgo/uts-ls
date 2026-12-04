import { AclEntryPermission } from '../../../../../java/nio/file/attribute/AclEntryPermission';
import UserPrincipal from '../../../../../java/nio/file/attribute/UserPrincipal';
import { AclEntryType } from '../../../../../java/nio/file/attribute/AclEntryType';
import Set from '../../../../../java/util/Set';
import AclEntry from '../../../../../java/nio/file/attribute/AclEntry';
import Class from '../../../../../java/lang/Class';
import { AclEntryFlag } from '../../../../../java/nio/file/attribute/AclEntryFlag';
export default class Builder {
    public static class: Class<Builder>;
    public setFlags(param0: Set<any>): Builder;
    public setPermissions(param0: AclEntryPermission[]): Builder;
    public setPermissions(param0: Set<any>): Builder;
    public build(): AclEntry;
    public setPrincipal(param0: UserPrincipal): Builder;
    public setFlags(param0: AclEntryFlag[]): Builder;
    public setType(param0: AclEntryType): Builder;
}
