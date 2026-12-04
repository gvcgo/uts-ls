import Bundle from '../../android/os/Bundle';
import PersistableBundle from '../../android/os/PersistableBundle';
import Class from '../../java/lang/Class';
import Activity from '../../android/app/Activity';
export default class AccountAuthenticatorActivity extends Activity {
    public static class: Class<AccountAuthenticatorActivity>;
    public constructor();
    public setAccountAuthenticatorResult(param0: Bundle): void;
    protected onCreate(param0: Bundle): void;
    public onCreate(param0: Bundle, param1: PersistableBundle): void;
    public finish(): void;
}
