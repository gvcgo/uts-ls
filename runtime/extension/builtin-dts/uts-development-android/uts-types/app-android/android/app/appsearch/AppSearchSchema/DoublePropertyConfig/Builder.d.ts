import Class from '../../../../../java/lang/Class';
import DoublePropertyConfig from '../../../../../android/app/appsearch/AppSearchSchema/DoublePropertyConfig';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setCardinality(param0: number): Builder;
    public build(): DoublePropertyConfig;
}
