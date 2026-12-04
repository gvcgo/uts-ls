import Dimension from '../../../../../com/dcloud/zxing2/Dimension';
import StringBuilder from '../../../../../java/lang/StringBuilder';
import Class from '../../../../../java/lang/Class';
import SymbolInfo from '../../../../../com/dcloud/zxing2/datamatrix/encoder/SymbolInfo';
import { SymbolShapeHint } from '../../../../../com/dcloud/zxing2/datamatrix/encoder/SymbolShapeHint';
export default class EncoderContext {
    public static class: Class<EncoderContext>;
    public pos: number;
    public constructor(param0: string);
    public getCurrent(): string;
    public setSkipAtEnd(param0: number): void;
    public updateSymbolInfo(param0: number): void;
    public resetEncoderSignal(): void;
    public getCodewords(): StringBuilder;
    public signalEncoderChange(param0: number): void;
    public hasMoreCharacters(): boolean;
    public getSymbolInfo(): SymbolInfo;
    public updateSymbolInfo(): void;
    public setSizeConstraints(param0: Dimension, param1: Dimension): void;
    public getNewEncoding(): number;
    public writeCodeword(param0: string): void;
    public getRemainingCharacters(): number;
    public resetSymbolInfo(): void;
    public getMessage(): string;
    public setSymbolShape(param0: SymbolShapeHint): void;
    public writeCodewords(param0: string): void;
    public getCurrentChar(): string;
    public getCodewordCount(): number;
}
