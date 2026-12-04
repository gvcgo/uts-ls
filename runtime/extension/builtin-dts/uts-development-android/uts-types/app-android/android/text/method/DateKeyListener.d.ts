import NumberKeyListener from '../../../android/text/method/NumberKeyListener';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
export default class DateKeyListener extends NumberKeyListener {
    public static class: Class<DateKeyListener>;
    public static CHARACTERS: string[];
    public constructor();
    public constructor(param0: Locale);
    public getInputType(): number;
    protected getAcceptedChars(): string[];
    public static getInstance(): DateKeyListener;
    public static getInstance(param0: Locale): DateKeyListener;
}
