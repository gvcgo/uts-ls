import Spanned from '../../../android/text/Spanned';
import NumberKeyListener from '../../../android/text/method/NumberKeyListener';
import CharSequence from '../../../java/lang/CharSequence';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
export default class DigitsKeyListener extends NumberKeyListener {
    public static class: Class<DigitsKeyListener>;
    public constructor();
    public constructor(param0: Locale);
    public constructor(param0: boolean, param1: boolean);
    public constructor(param0: Locale, param1: boolean, param2: boolean);
    public getInputType(): number;
    protected getAcceptedChars(): string[];
    public filter(param0: CharSequence, param1: number, param2: number, param3: Spanned, param4: number, param5: number): CharSequence;
    public static getInstance(param0: string): DigitsKeyListener;
    public static getInstance(param0: Locale, param1: boolean, param2: boolean): DigitsKeyListener;
    public static getInstance(): DigitsKeyListener;
    public static getInstance(param0: boolean, param1: boolean): DigitsKeyListener;
    public static getInstance(param0: Locale): DigitsKeyListener;
}
