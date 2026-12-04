import RemoteViews from '../../../../android/widget/RemoteViews';
import OnClickAction from '../../../../android/service/autofill/OnClickAction';
import Transformation from '../../../../android/service/autofill/Transformation';
import Validator from '../../../../android/service/autofill/Validator';
import BatchUpdates from '../../../../android/service/autofill/BatchUpdates';
import Class from '../../../../java/lang/Class';
import CustomDescription from '../../../../android/service/autofill/CustomDescription';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: RemoteViews);
    public addChild(param0: number, param1: Transformation): Builder;
    public batchUpdate(param0: Validator, param1: BatchUpdates): Builder;
    public addOnClickAction(param0: number, param1: OnClickAction): Builder;
    public build(): CustomDescription;
}
