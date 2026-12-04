import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default class RoleManager {
    public static class: Class<RoleManager>;
    public static ROLE_SMS: string;
    public static ROLE_ASSISTANT: string;
    public static ROLE_HOME: string;
    public static ROLE_CALL_SCREENING: string;
    public static ROLE_CALL_REDIRECTION: string;
    public static ROLE_DIALER: string;
    public static ROLE_BROWSER: string;
    public static ROLE_EMERGENCY: string;
    public constructor();
    public createRequestRoleIntent(param0: string): Intent;
    public isRoleAvailable(param0: string): boolean;
    public isRoleHeld(param0: string): boolean;
}
