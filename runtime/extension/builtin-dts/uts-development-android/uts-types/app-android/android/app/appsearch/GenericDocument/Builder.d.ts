import GenericDocument from '../../../../android/app/appsearch/GenericDocument';
import Class from '../../../../java/lang/Class';
export default class Builder<e> {
    public static class: Class<Builder<any>>;
    public constructor(param0: string, param1: string, param2: string);
    public setScore(param0: number): Builder<any>;
    public setCreationTimestampMillis(param0: number): Builder<any>;
    public setPropertyBoolean(param0: string, param1: boolean[]): Builder<any>;
    public setPropertyDocument(param0: string, param1: GenericDocument[]): Builder<any>;
    public build(): GenericDocument;
    public setPropertyLong(param0: string, param1: number[]): Builder<any>;
    public setPropertyBytes(param0: string, param1: number[][]): Builder<any>;
    public setTtlMillis(param0: number): Builder<any>;
    public setPropertyDouble(param0: string, param1: number[]): Builder<any>;
    public setPropertyString(param0: string, param1: string[]): Builder<any>;
}
