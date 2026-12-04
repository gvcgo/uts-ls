import Permission from '../../../java/security/Permission';
import Class from '../../../java/lang/Class';
export default class PrivateCredentialPermission extends Permission {
    public static class: Class<PrivateCredentialPermission>;
    public constructor(param0: string, param1: string);
    public getActions(): string;
    public implies(param0: Permission): boolean;
    public getPrincipals(): string[][];
    public getCredentialClass(): string;
}
