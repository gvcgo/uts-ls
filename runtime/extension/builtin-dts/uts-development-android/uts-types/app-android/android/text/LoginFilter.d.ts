import Spanned from '../../android/text/Spanned';
import CharSequence from '../../java/lang/CharSequence';
import UsernameFilterGMail from '../../android/text/LoginFilter/UsernameFilterGMail';
import Class from '../../java/lang/Class';
import InputFilter from '../../android/text/InputFilter';
import PasswordFilterGMail from '../../android/text/LoginFilter/PasswordFilterGMail';
import UsernameFilterGeneric from '../../android/text/LoginFilter/UsernameFilterGeneric';
export default class LoginFilter implements InputFilter {
    public static class: Class<LoginFilter>;
    static PasswordFilterGMail: typeof PasswordFilterGMail;
    static UsernameFilterGeneric: typeof UsernameFilterGeneric;
    static UsernameFilterGMail: typeof UsernameFilterGMail;
    public constructor();
    public onStop(): void;
    public onStart(): void;
    public onInvalidCharacter(param0: string): void;
    public isAllowed(param0: string): boolean;
    public filter(param0: CharSequence, param1: number, param2: number, param3: Spanned, param4: number, param5: number): CharSequence;
}
