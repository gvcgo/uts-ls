import BooleanPropertyConfig from '../../../../../android/app/appsearch/AppSearchSchema/BooleanPropertyConfig';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setCardinality(param0: number): Builder;
    public build(): BooleanPropertyConfig;
}
