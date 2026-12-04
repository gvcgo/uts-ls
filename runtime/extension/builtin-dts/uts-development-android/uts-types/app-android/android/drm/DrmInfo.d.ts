import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DrmInfo {
    public static class: Class<DrmInfo>;
    public constructor(param0: number, param1: string, param2: string);
    public constructor(param0: number, param1: number[], param2: string);
    public put(param0: string, param1: Object): void;
    public getInfoType(): number;
    public iterator(): Iterator<any>;
    public getData(): number[];
    public getMimeType(): string;
    public get(param0: string): Object;
    public keyIterator(): Iterator<any>;
}
