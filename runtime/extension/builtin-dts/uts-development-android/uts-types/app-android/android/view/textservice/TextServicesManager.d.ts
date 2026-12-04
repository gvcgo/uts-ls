import SpellCheckerSessionListener from '../../../android/view/textservice/SpellCheckerSession/SpellCheckerSessionListener';
import List from '../../../java/util/List';
import Bundle from '../../../android/os/Bundle';
import Executor from '../../../java/util/concurrent/Executor';
import Locale from '../../../java/util/Locale';
import SpellCheckerInfo from '../../../android/view/textservice/SpellCheckerInfo';
import Class from '../../../java/lang/Class';
import SpellCheckerSession from '../../../android/view/textservice/SpellCheckerSession';
import SpellCheckerSessionParams from '../../../android/view/textservice/SpellCheckerSession/SpellCheckerSessionParams';
export default class TextServicesManager {
    public static class: Class<TextServicesManager>;
    public isSpellCheckerEnabled(): boolean;
    public newSpellCheckerSession(param0: Bundle, param1: Locale, param2: SpellCheckerSessionListener, param3: boolean): SpellCheckerSession;
    public newSpellCheckerSession(param0: SpellCheckerSessionParams, param1: Executor, param2: SpellCheckerSessionListener): SpellCheckerSession;
    public getCurrentSpellCheckerInfo(): SpellCheckerInfo;
    public getEnabledSpellCheckerInfos(): List<any>;
}
