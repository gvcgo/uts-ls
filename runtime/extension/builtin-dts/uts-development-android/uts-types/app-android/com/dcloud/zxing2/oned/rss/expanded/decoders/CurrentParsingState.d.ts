import { State } from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/CurrentParsingState/State';
import Class from '../../../../../../../java/lang/Class';
export default class CurrentParsingState {
    public static class: Class<CurrentParsingState>;
    public constructor();
    public incrementPosition(param0: number): void;
    public isAlpha(): boolean;
    public setAlpha(): void;
    public isIsoIec646(): boolean;
    public setPosition(param0: number): void;
    public isNumeric(): boolean;
    public setNumeric(): void;
    public setIsoIec646(): void;
    public getPosition(): number;
}
