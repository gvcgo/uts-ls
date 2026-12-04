import Bundle from '../../../../../android/os/Bundle';
import Locale from '../../../../../java/util/Locale';
import Class from '../../../../../java/lang/Class';
import SpellCheckerSessionParams from '../../../../../android/view/textservice/SpellCheckerSession/SpellCheckerSessionParams';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): SpellCheckerSessionParams;
    public setLocale(param0: Locale): Builder;
    public setExtras(param0: Bundle): Builder;
    public setSupportedAttributes(param0: number): Builder;
    public setShouldReferToSpellCheckerLanguageSettings(param0: boolean): Builder;
}
