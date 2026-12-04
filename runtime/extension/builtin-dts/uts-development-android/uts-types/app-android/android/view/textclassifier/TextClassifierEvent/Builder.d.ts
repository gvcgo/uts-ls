import Bundle from '../../../../android/os/Bundle';
import 1 from '../../../../android/view/textclassifier/TextClassifierEvent/1';
import ULocale from '../../../../android/icu/util/ULocale';
import Class from '../../../../java/lang/Class';
import TextClassificationContext from '../../../../android/view/textclassifier/TextClassificationContext';
export default class Builder<T> {
    public static class: Class<Builder<any>>;
    public constructor(param0: any);
    public setScores(param0: number[]): Builder<any>;
    public setEventContext(param0: TextClassificationContext): Builder<any>;
    public setModelName(param0: string): Builder<any>;
    public setExtras(param0: Bundle): Builder<any>;
    public setEntityTypes(param0: string[]): Builder<any>;
    public setResultId(param0: string): Builder<any>;
    public setEventIndex(param0: number): Builder<any>;
    public setLocale(param0: ULocale): Builder<any>;
    public setActionIndices(param0: number[]): Builder<any>;
}
