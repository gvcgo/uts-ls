import TracingConfig from '../../../android/webkit/TracingConfig';
import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addCategories(param0: number[]): Builder;
    public build(): TracingConfig;
    public addCategories(param0: string[]): Builder;
    public addCategories(param0: Collection<any>): Builder;
    public setTracingMode(param0: number): Builder;
}
