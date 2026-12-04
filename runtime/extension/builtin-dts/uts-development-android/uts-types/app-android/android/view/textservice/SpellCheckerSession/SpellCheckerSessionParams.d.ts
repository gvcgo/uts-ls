import Bundle from '../../../../android/os/Bundle';
import Builder from '../../../../android/view/textservice/SpellCheckerSession/SpellCheckerSessionParams/Builder';
import Locale from '../../../../java/util/Locale';
import Class from '../../../../java/lang/Class';
export default class SpellCheckerSessionParams {
    public static class: Class<SpellCheckerSessionParams>;
    static Builder: typeof Builder;
    public shouldReferToSpellCheckerLanguageSettings(): boolean;
    public getSupportedAttributes(): number;
    public getExtras(): Bundle;
    public getLocale(): Locale;
}
