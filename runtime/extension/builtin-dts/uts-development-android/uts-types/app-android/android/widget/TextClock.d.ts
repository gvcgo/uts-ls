import Context from '../../android/content/Context';
import TextView from '../../android/widget/TextView';
import CharSequence from '../../java/lang/CharSequence';
import AttributeSet from '../../android/util/AttributeSet';
import Class from '../../java/lang/Class';
export default class TextClock extends TextView {
    public static class: Class<TextClock>;
    public static DEFAULT_FORMAT_24_HOUR: CharSequence;
    public static DEFAULT_FORMAT_12_HOUR: CharSequence;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public setFormat24Hour(param0: CharSequence): void;
    protected onDetachedFromWindow(): void;
    public getTimeZone(): string;
    public setTimeZone(param0: string): void;
    public setFormat12Hour(param0: CharSequence): void;
    public refreshTime(): void;
    public getFormat24Hour(): CharSequence;
    public getFormat12Hour(): CharSequence;
    public onVisibilityAggregated(param0: boolean): void;
    public is24HourModeEnabled(): boolean;
    protected onAttachedToWindow(): void;
}
