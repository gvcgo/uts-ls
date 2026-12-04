import List from '../../../../java/util/List';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Integer from '../../../../java/lang/Integer';
export default class DecoderResult {
    public static class: Class<DecoderResult>;
    public textCharset: string;
    public constructor(param0: number[], param1: string, param2: List<any>, param3: string);
    public constructor(param0: number[], param1: string, param2: List<any>, param3: string, param4: number, param5: number);
    public getErrorsCorrected(): Integer;
    public setErrorsCorrected(param0: Integer): void;
    public getECLevel(): string;
    public getOther(): Object;
    public hasStructuredAppend(): boolean;
    public getByteSegments(): List<any>;
    public getStructuredAppendSequenceNumber(): number;
    public setErasures(param0: Integer): void;
    public setOther(param0: Object): void;
    public getText(): string;
    public getStructuredAppendParity(): number;
    public getErasures(): Integer;
    public getRawBytes(): number[];
}
