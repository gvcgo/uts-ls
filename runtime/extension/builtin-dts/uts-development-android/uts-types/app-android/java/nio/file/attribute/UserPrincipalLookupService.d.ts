import UserPrincipal from '../../../../java/nio/file/attribute/UserPrincipal';
import Class from '../../../../java/lang/Class';
import GroupPrincipal from '../../../../java/nio/file/attribute/GroupPrincipal';
export default class UserPrincipalLookupService {
    public static class: Class<UserPrincipalLookupService>;
    protected constructor();
    public lookupPrincipalByName(param0: string): UserPrincipal;
    public lookupPrincipalByGroupName(param0: string): GroupPrincipal;
}
