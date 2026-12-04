import SaveInfo from '../../../../android/service/autofill/SaveInfo';
import CharSequence from '../../../../java/lang/CharSequence';
import CustomDescription from '../../../../android/service/autofill/CustomDescription';
import IntentSender from '../../../../android/content/IntentSender';
import Validator from '../../../../android/service/autofill/Validator';
import Class from '../../../../java/lang/Class';
import Sanitizer from '../../../../android/service/autofill/Sanitizer';
import AutofillId from '../../../../android/view/autofill/AutofillId';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public constructor(param0: number, param1: AutofillId[]);
    public setDescription(param0: CharSequence): Builder;
    public setCustomDescription(param0: CustomDescription): Builder;
    public addSanitizer(param0: Sanitizer, param1: AutofillId[]): Builder;
    public build(): SaveInfo;
    public setOptionalIds(param0: AutofillId[]): Builder;
    public setNegativeAction(param0: number, param1: IntentSender): Builder;
    public setPositiveAction(param0: number): Builder;
    public setTriggerId(param0: AutofillId): Builder;
    public setValidator(param0: Validator): Builder;
    public setFlags(param0: number): Builder;
}
