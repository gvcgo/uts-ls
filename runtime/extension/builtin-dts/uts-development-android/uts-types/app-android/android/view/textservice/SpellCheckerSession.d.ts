import SpellCheckerSessionListener from '../../../android/view/textservice/SpellCheckerSession/SpellCheckerSessionListener';
import TextInfo from '../../../android/view/textservice/TextInfo';
import SpellCheckerInfo from '../../../android/view/textservice/SpellCheckerInfo';
import Class from '../../../java/lang/Class';
import SpellCheckerSessionParams from '../../../android/view/textservice/SpellCheckerSession/SpellCheckerSessionParams';
export default class SpellCheckerSession {
    public static class: Class<SpellCheckerSession>;
    public static SERVICE_META_DATA: string;
    static SpellCheckerSessionListener: typeof SpellCheckerSessionListener;
    static SpellCheckerSessionParams: typeof SpellCheckerSessionParams;
    public constructor();
    public getSuggestions(param0: TextInfo, param1: number): void;
    public getSentenceSuggestions(param0: TextInfo[], param1: number): void;
    protected finalize(): void;
    public close(): void;
    public getSuggestions(param0: TextInfo[], param1: number, param2: boolean): void;
    public isSessionDisconnected(): boolean;
    public cancel(): void;
    public getSpellChecker(): SpellCheckerInfo;
}
