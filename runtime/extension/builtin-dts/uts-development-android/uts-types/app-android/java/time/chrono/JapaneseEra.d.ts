import { TextStyle } from '../../../java/time/format/TextStyle';
import TemporalField from '../../../java/time/temporal/TemporalField';
import Era from '../../../java/time/chrono/Era';
import Serializable from '../../../java/io/Serializable';
import ValueRange from '../../../java/time/temporal/ValueRange';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
export default class JapaneseEra implements Era, Serializable {
    public static class: Class<JapaneseEra>;
    public static SHOWA: JapaneseEra;
    public static TAISHO: JapaneseEra;
    public static REIWA: JapaneseEra;
    public static MEIJI: JapaneseEra;
    public static HEISEI: JapaneseEra;
    public getValue(): number;
    public toString(): string;
    public range(param0: TemporalField): ValueRange;
    public getDisplayName(param0: TextStyle, param1: Locale): string;
    public static values(): JapaneseEra[];
    public static valueOf(param0: string): JapaneseEra;
    public static of(param0: number): JapaneseEra;
}
