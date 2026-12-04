import RemoteViews from '../../../../android/widget/RemoteViews';
import Transformation from '../../../../android/service/autofill/Transformation';
import BatchUpdates from '../../../../android/service/autofill/BatchUpdates';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): BatchUpdates;
    public transformChild(param0: number, param1: Transformation): Builder;
    public updateTemplate(param0: RemoteViews): Builder;
}
