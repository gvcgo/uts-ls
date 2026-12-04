import RemoteViews from '../../../../android/widget/RemoteViews';
import InlinePresentation from '../../../../android/service/autofill/InlinePresentation';
import Dataset from '../../../../android/service/autofill/Dataset';
import IntentSender from '../../../../android/content/IntentSender';
import AutofillValue from '../../../../android/view/autofill/AutofillValue';
import Class from '../../../../java/lang/Class';
import Pattern from '../../../../java/util/regex/Pattern';
import AutofillId from '../../../../android/view/autofill/AutofillId';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: RemoteViews);
    public constructor();
    public setValue(param0: AutofillId, param1: AutofillValue, param2: RemoteViews): Builder;
    public setValue(param0: AutofillId, param1: AutofillValue, param2: RemoteViews, param3: InlinePresentation): Builder;
    public setValue(param0: AutofillId, param1: AutofillValue, param2: Pattern, param3: RemoteViews): Builder;
    public setValue(param0: AutofillId, param1: AutofillValue, param2: Pattern): Builder;
    public build(): Dataset;
    public setValue(param0: AutofillId, param1: AutofillValue): Builder;
    public setValue(param0: AutofillId, param1: AutofillValue, param2: Pattern, param3: RemoteViews, param4: InlinePresentation): Builder;
    public setValue(param0: AutofillId, param1: AutofillValue, param2: RemoteViews, param3: InlinePresentation, param4: InlinePresentation): Builder;
    public setAuthentication(param0: IntentSender): Builder;
    public setId(param0: string): Builder;
    public setInlinePresentation(param0: InlinePresentation, param1: InlinePresentation): Builder;
    public setInlinePresentation(param0: InlinePresentation): Builder;
    public setValue(param0: AutofillId, param1: AutofillValue, param2: Pattern, param3: RemoteViews, param4: InlinePresentation, param5: InlinePresentation): Builder;
}
