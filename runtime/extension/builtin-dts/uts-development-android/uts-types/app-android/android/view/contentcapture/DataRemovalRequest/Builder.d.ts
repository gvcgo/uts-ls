import DataRemovalRequest from '../../../../android/view/contentcapture/DataRemovalRequest';
import Class from '../../../../java/lang/Class';
import LocusId from '../../../../android/content/LocusId';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public forEverything(): Builder;
    public addLocusId(param0: LocusId, param1: number): Builder;
    public build(): DataRemovalRequest;
}
