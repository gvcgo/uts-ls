import Context from '../../android/content/Context';
import AccountAuthenticatorResponse from '../../android/accounts/AccountAuthenticatorResponse';
import Bundle from '../../android/os/Bundle';
import Account from '../../android/accounts/Account';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class AbstractAccountAuthenticator {
    public static class: Class<AbstractAccountAuthenticator>;
    public static KEY_CUSTOM_TOKEN_EXPIRY: string;
    public constructor(param0: Context);
    public isCredentialsUpdateSuggested(param0: AccountAuthenticatorResponse, param1: Account, param2: string): Bundle;
    public hasFeatures(param0: AccountAuthenticatorResponse, param1: Account, param2: string[]): Bundle;
    public addAccount(param0: AccountAuthenticatorResponse, param1: string, param2: string, param3: string[], param4: Bundle): Bundle;
    public getAuthToken(param0: AccountAuthenticatorResponse, param1: Account, param2: string, param3: Bundle): Bundle;
    public finishSession(param0: AccountAuthenticatorResponse, param1: string, param2: Bundle): Bundle;
    public getAuthTokenLabel(param0: string): string;
    public startUpdateCredentialsSession(param0: AccountAuthenticatorResponse, param1: Account, param2: string, param3: Bundle): Bundle;
    public getIBinder(): IBinder;
    public confirmCredentials(param0: AccountAuthenticatorResponse, param1: Account, param2: Bundle): Bundle;
    public editProperties(param0: AccountAuthenticatorResponse, param1: string): Bundle;
    public updateCredentials(param0: AccountAuthenticatorResponse, param1: Account, param2: string, param3: Bundle): Bundle;
    public startAddAccountSession(param0: AccountAuthenticatorResponse, param1: string, param2: string, param3: string[], param4: Bundle): Bundle;
    public getAccountCredentialsForCloning(param0: AccountAuthenticatorResponse, param1: Account): Bundle;
    public getAccountRemovalAllowed(param0: AccountAuthenticatorResponse, param1: Account): Bundle;
    public addAccountFromCredentials(param0: AccountAuthenticatorResponse, param1: Account, param2: Bundle): Bundle;
}
