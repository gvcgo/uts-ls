import AttributionSource from '../../../android/content/AttributionSource';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public build(): AttributionSource;
    public setPackageName(param0: string): Builder;
    public setAttributionTag(param0: string): Builder;
    public setNext(param0: AttributionSource): Builder;
}
